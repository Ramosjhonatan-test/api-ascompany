import { Injectable, Logger } from '@nestjs/common';
import { contexto } from '../comun/contexto.js';
import {
  aFecha,
  paginar,
  resultadoPaginado,
  type PaginacionDto,
} from '../comun/util.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

export type AccionBitacora =
  | 'CREAR'
  | 'ACTUALIZAR'
  | 'ELIMINAR'
  | 'LOGIN'
  | 'LOGIN_FALLIDO'
  | 'CAMBIAR_PASSWORD'
  | 'APROBAR'
  | 'RECHAZAR'
  | 'DESEMBOLSAR'
  | 'REPROGRAMAR'
  | 'ANULAR'
  | 'REGISTRAR_PAGO'
  | 'ANULAR_PAGO'
  | 'CONSULTA_CLIENTE'
  | 'CONSULTA_CLIENTE_FALLIDA';

type Cliente = Prisma.TransactionClient | PrismaService;

/** Registro de operaciones: quién hizo qué, cuándo y desde dónde (ISO/IEC 27002 8.15; OWASP A09). */
@Injectable()
export class BitacoraService {
  private readonly log = new Logger('Bitacora');

  constructor(private readonly prisma: PrismaService) {}

  /** Usa `tx` para que el registro quede dentro de la misma transacción que la operación. */
  async registrar(
    accion: AccionBitacora,
    entidad: string,
    entidadId?: string | number | null,
    detalle?: Record<string, unknown>,
    tx: Cliente = this.prisma,
    usuarioId?: number,
  ) {
    const ctx = contexto.actual();
    try {
      await tx.bitacora.create({
        data: {
          usuarioId: usuarioId ?? ctx.usuario?.id ?? null,
          accion,
          entidad,
          entidadId: entidadId == null ? null : String(entidadId),
          detalle: detalle
            ? (JSON.parse(JSON.stringify(detalle)) as Prisma.InputJsonValue)
            : undefined,
          ip: ctx.ip ?? null,
          userAgent: ctx.userAgent ?? null,
        },
      });
    } catch (e) {
      // Dentro de una transacción el error debe propagarse; fuera, no se interrumpe la operación.
      if (tx !== this.prisma) throw e;
      this.log.error(`No se pudo registrar en bitácora: ${String(e)}`);
    }
  }

  async listar(
    f: PaginacionDto & {
      usuarioId?: number;
      entidad?: string;
      accion?: string;
      desde?: string;
      hasta?: string;
    },
  ) {
    const where: Prisma.BitacoraWhereInput = {
      usuarioId: f.usuarioId,
      entidad: f.entidad,
      accion: f.accion,
      fecha: {
        gte: f.desde ? aFecha(f.desde) : undefined,
        lt: f.hasta
          ? new Date(aFecha(f.hasta).getTime() + 86_400_000)
          : undefined,
      },
    };
    const [datos, total] = await this.prisma.$transaction([
      this.prisma.bitacora.findMany({
        where,
        orderBy: { fecha: 'desc' },
        ...paginar(f),
        include: {
          usuario: {
            select: { username: true, nombres: true, apellidos: true },
          },
        },
      }),
      this.prisma.bitacora.count({ where }),
    ]);
    return resultadoPaginado(
      datos.map((b) => ({ ...b, id: b.id.toString() })),
      total,
      f,
    );
  }
}
