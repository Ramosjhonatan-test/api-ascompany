import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BitacoraService } from '../bitacora/bitacora.service.js';
import { contexto } from '../comun/contexto.js';
import type { TipoDocumento } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  type Almacen,
  crearAlmacen,
  detectarFormato,
  limpiarNombre,
  TAMANO_MAXIMO,
} from './almacen.js';
import {
  evaluarExpediente,
  REQUISITOS,
  type TipoPersona,
} from './requisitos.js';

const SELECCION = {
  id: true,
  tipo: true,
  nombreOriginal: true,
  mimeType: true,
  tamano: true,
  observacion: true,
  creadoEn: true,
  subidoPor: { select: { nombres: true, apellidos: true } },
} as const;

@Injectable()
export class DocumentosService {
  private readonly log = new Logger('Documentos');
  private readonly almacen: Almacen;

  constructor(
    private readonly prisma: PrismaService,
    private readonly bitacora: BitacoraService,
    config: ConfigService,
  ) {
    this.almacen = crearAlmacen(
      config.get<string>('DIRECTORIO_DOCUMENTOS', 'almacen/documentos'),
    );
  }

  private dueno(persona: TipoPersona, id: number) {
    return persona === 'cliente' ? { clienteId: id } : { garanteId: id };
  }

  private async existe(persona: TipoPersona, id: number) {
    const n =
      persona === 'cliente'
        ? await this.prisma.cliente.count({ where: { id } })
        : await this.prisma.garante.count({ where: { id } });
    if (!n)
      throw new NotFoundException(
        persona === 'cliente'
          ? 'Cliente no encontrado'
          : 'Garante no encontrado',
      );
  }

  /** Requisitos de la persona con los documentos subidos para cada uno. */
  async expediente(persona: TipoPersona, id: number) {
    await this.existe(persona, id);
    const documentos = await this.prisma.documento.findMany({
      where: this.dueno(persona, id),
      orderBy: { creadoEn: 'asc' },
      select: SELECCION,
    });
    return {
      requisitos: REQUISITOS[persona].map((r) => ({
        ...r,
        documentos: documentos.filter((d) => d.tipo === r.tipo),
      })),
      resumen: evaluarExpediente(
        persona,
        documentos.map((d) => d.tipo),
      ),
    };
  }

  /** Resumen del expediente de varias personas a la vez (para listados). */
  async resumenes(persona: TipoPersona, ids: number[]) {
    const tipos = new Map<number, TipoDocumento[]>();
    if (ids.length) {
      const docs = await this.prisma.documento.findMany({
        where:
          persona === 'cliente'
            ? { clienteId: { in: ids } }
            : { garanteId: { in: ids } },
        select: { clienteId: true, garanteId: true, tipo: true },
        distinct: ['clienteId', 'garanteId', 'tipo'],
      });
      for (const d of docs) {
        const dueno = (
          persona === 'cliente' ? d.clienteId : d.garanteId
        ) as number;
        tipos.set(dueno, [...(tipos.get(dueno) ?? []), d.tipo]);
      }
    }
    return new Map(
      ids.map((i) => [i, evaluarExpediente(persona, tipos.get(i) ?? [])]),
    );
  }

  async subir(
    persona: TipoPersona,
    id: number,
    tipo: TipoDocumento,
    archivo: Express.Multer.File | undefined,
    observacion?: string,
  ) {
    await this.existe(persona, id);
    if (!REQUISITOS[persona].some((r) => r.tipo === tipo))
      throw new BadRequestException('Tipo de documento no válido');
    if (!archivo?.buffer?.length)
      throw new BadRequestException('Adjunte un archivo');
    if (archivo.size > TAMANO_MAXIMO)
      throw new BadRequestException('El archivo supera los 4 MB');
    const formato = detectarFormato(archivo.buffer);
    if (!formato)
      throw new BadRequestException(
        'Solo se aceptan archivos PDF, JPG, PNG o WEBP',
      );

    const { relativa, sha256 } = await this.almacen.guardar(
      `${persona}s/${id}`,
      archivo.buffer,
      formato.ext,
      formato.mime,
    );
    try {
      const d = await this.prisma.documento.create({
        data: {
          ...this.dueno(persona, id),
          tipo,
          nombreOriginal: limpiarNombre(archivo.originalname),
          archivo: relativa,
          mimeType: formato.mime,
          tamano: archivo.size,
          sha256,
          observacion: observacion?.trim() || null,
          subidoPorId: contexto.actual().usuario?.id,
        },
        select: SELECCION,
      });
      await this.bitacora.registrar('CREAR', 'Documento', d.id, {
        [`${persona}Id`]: id,
        tipo,
        nombre: d.nombreOriginal,
      });
      return d;
    } catch (e) {
      await this.almacen.eliminar(relativa); // no dejar archivos huérfanos
      throw e;
    }
  }

  async archivo(id: number) {
    const d = await this.prisma.documento.findUnique({ where: { id } });
    if (!d) throw new NotFoundException('Documento no encontrado');
    try {
      return { documento: d, contenido: await this.almacen.leer(d.archivo) };
    } catch (e) {
      this.log.error(`Falta el archivo del documento ${id}: ${String(e)}`);
      throw new NotFoundException(
        'El archivo del documento no está disponible',
      );
    }
  }

  async eliminar(id: number) {
    const d = await this.prisma.documento.findUnique({ where: { id } });
    if (!d) throw new NotFoundException('Documento no encontrado');
    await this.prisma.documento.delete({ where: { id } });
    await this.bitacora.registrar('ELIMINAR', 'Documento', id, {
      clienteId: d.clienteId,
      garanteId: d.garanteId,
      tipo: d.tipo,
      nombre: d.nombreOriginal,
      sha256: d.sha256,
    });
    await this.almacen
      .eliminar(d.archivo)
      .catch((e) => this.log.warn(`No se borró ${d.archivo}: ${String(e)}`));
  }

  /** Estado documental del cliente y de los garantes de un préstamo (para aprobarlo). */
  async expedientePrestamo(prestamoId: number) {
    const p = await this.prisma.prestamo.findUnique({
      where: { id: prestamoId },
      select: {
        clienteId: true,
        garantes: {
          select: {
            garante: {
              select: {
                id: true,
                nombres: true,
                apellidoPaterno: true,
                apellidoMaterno: true,
              },
            },
          },
        },
      },
    });
    if (!p) throw new NotFoundException('Préstamo no encontrado');
    const cliente = (await this.resumenes('cliente', [p.clienteId])).get(
      p.clienteId,
    )!;
    const rg = await this.resumenes(
      'garante',
      p.garantes.map((g) => g.garante.id),
    );
    const garantes = p.garantes.map(({ garante: g }) => ({
      ...g,
      ...rg.get(g.id)!,
    }));
    return {
      cliente,
      garantes,
      completo: cliente.completo && garantes.every((g) => g.completo),
      exigido: await this.exigido(),
    };
  }

  /** Parámetro: ¿se bloquea la aprobación si falta algún documento obligatorio? (por defecto, sí) */
  async exigido() {
    const p = await this.prisma.parametro.findUnique({
      where: { clave: 'exigir_expediente_completo' },
    });
    return (p?.valor ?? 'SI').trim().toUpperCase() !== 'NO';
  }
}
