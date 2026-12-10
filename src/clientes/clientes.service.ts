import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BitacoraService } from '../bitacora/bitacora.service.js';
import { calcularCapacidadPago } from '../calculos/index.js';
import { contexto } from '../comun/contexto.js';
import {
  aFecha,
  hoyISO,
  negocio,
  paginar,
  resultadoPaginado,
} from '../comun/util.js';
import { ConfiguracionService } from '../configuracion/configuracion.service.js';
import { DocumentosService } from '../documentos/documentos.service.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  ActualizarClienteDto,
  ActualizarGaranteDto,
  CrearClienteDto,
  CrearEvaluacionDto,
  CrearGaranteDto,
  FiltroPersonasDto,
} from './personas.dto.js';

/** Búsqueda por CI, nombres o apellidos (sin distinguir mayúsculas). */
function filtroBusqueda(buscar?: string) {
  if (!buscar) return undefined;
  const palabras = buscar.trim().split(/\s+/).slice(0, 4);
  return palabras.map((p) => ({
    OR: ['ci', 'nombres', 'apellidoPaterno', 'apellidoMaterno'].map(
      (campo) => ({
        [campo]: { contains: p, mode: 'insensitive' as const },
      }),
    ),
  }));
}

/** Clientes y garantes deben ser mayores de edad (y la fecha, razonable). */
function validarFechaNacimiento(fecha?: string | null) {
  if (!fecha) return;
  const hoy = hoyISO();
  const limite = `${Number(hoy.slice(0, 4)) - 18}${hoy.slice(4)}`;
  if (fecha > limite)
    throw new BadRequestException('Debe ser mayor de 18 años');
  if (fecha < '1920-01-01')
    throw new BadRequestException('Fecha de nacimiento no válida');
}

@Injectable()
export class ClientesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bitacora: BitacoraService,
    private readonly config: ConfiguracionService,
    private readonly documentos: DocumentosService,
  ) {}

  // ─── Clientes ───

  async listar(f: FiltroPersonasDto) {
    const where: Prisma.ClienteWhereInput = {
      activo: f.activo,
      AND: filtroBusqueda(f.buscar),
    };
    const [datos, total] = await this.prisma.$transaction([
      this.prisma.cliente.findMany({
        where,
        orderBy: [{ apellidoPaterno: 'asc' }, { nombres: 'asc' }],
        ...paginar(f),
        include: {
          _count: {
            select: {
              prestamos: {
                where: { estado: { in: ['VIGENTE', 'REPROGRAMADO'] } },
              },
            },
          },
        },
      }),
      this.prisma.cliente.count({ where }),
    ]);
    const expedientes = await this.documentos.resumenes(
      'cliente',
      datos.map((c) => c.id),
    );
    return resultadoPaginado(
      datos.map(({ _count, ...c }) => ({
        ...c,
        prestamosActivos: _count.prestamos,
        expediente: expedientes.get(c.id),
      })),
      total,
      f,
    );
  }

  async obtener(id: number) {
    const c = await this.prisma.cliente.findUnique({
      where: { id },
      include: {
        prestamos: {
          orderBy: { fechaSolicitud: 'desc' },
          select: {
            id: true,
            numero: true,
            monto: true,
            estado: true,
            saldoCapital: true,
            frecuencia: true,
            numeroCuotas: true,
            fechaDesembolso: true,
            producto: { select: { nombre: true } },
          },
        },
        evaluaciones: {
          orderBy: { fecha: 'desc' },
          take: 10,
          include: {
            evaluadoPor: { select: { nombres: true, apellidos: true } },
          },
        },
        registradoPor: { select: { nombres: true, apellidos: true } },
      },
    });
    if (!c) throw new NotFoundException('Cliente no encontrado');
    return c;
  }

  async crear(dto: CrearClienteDto) {
    validarFechaNacimiento(dto.fechaNacimiento);
    const c = await this.prisma.cliente.create({
      data: {
        ...dto,
        complemento: dto.complemento ?? '',
        fechaNacimiento: aFecha(dto.fechaNacimiento),
        registradoPorId: contexto.actual().usuario?.id,
      },
    });
    await this.bitacora.registrar('CREAR', 'Cliente', c.id, { ci: c.ci });
    return c;
  }

  async actualizar(id: number, dto: ActualizarClienteDto) {
    validarFechaNacimiento(dto.fechaNacimiento);
    await this.existe(id);
    const c = await this.prisma.cliente.update({
      where: { id },
      data: {
        ...dto,
        fechaNacimiento: dto.fechaNacimiento
          ? aFecha(dto.fechaNacimiento)
          : undefined,
      },
    });
    await this.bitacora.registrar('ACTUALIZAR', 'Cliente', id, { ...dto });
    return c;
  }

  private async existe(id: number) {
    if (!(await this.prisma.cliente.count({ where: { id } })))
      throw new NotFoundException('Cliente no encontrado');
  }

  // ─── Evaluación de capacidad de pago ───

  async crearEvaluacion(clienteId: number, dto: CrearEvaluacionDto) {
    await this.existe(clienteId);
    const margenSeguridad = await this.config.parametro(
      'margen_seguridad',
      '0.20',
    );
    const { saldoDisponible, capacidadPago } = negocio(() =>
      calcularCapacidadPago({ ...dto, margenSeguridad }),
    );
    const e = await this.prisma.evaluacionCrediticia.create({
      data: {
        clienteId,
        ventasMensuales: dto.ventasMensuales,
        costoVentas: dto.costoVentas,
        gastosOperativos: dto.gastosOperativos,
        gastosFamiliares: dto.gastosFamiliares,
        otrosIngresos: dto.otrosIngresos ?? 0,
        otrasDeudas: dto.otrasDeudas ?? 0,
        observaciones: dto.observaciones,
        saldoDisponible: saldoDisponible.toFixed(2),
        margenSeguridad,
        capacidadPago: capacidadPago.toFixed(2),
        evaluadoPorId: contexto.actual().usuario!.id,
      },
    });
    await this.bitacora.registrar('CREAR', 'EvaluacionCrediticia', e.id, {
      clienteId,
      capacidadPago: e.capacidadPago,
    });
    return e;
  }

  // ─── Garantes ───

  async listarGarantes(f: FiltroPersonasDto) {
    const where: Prisma.GaranteWhereInput = {
      activo: f.activo,
      AND: filtroBusqueda(f.buscar),
    };
    const [datos, total] = await this.prisma.$transaction([
      this.prisma.garante.findMany({
        where,
        orderBy: [{ apellidoPaterno: 'asc' }, { nombres: 'asc' }],
        ...paginar(f),
      }),
      this.prisma.garante.count({ where }),
    ]);
    const expedientes = await this.documentos.resumenes(
      'garante',
      datos.map((g) => g.id),
    );
    return resultadoPaginado(
      datos.map((g) => ({ ...g, expediente: expedientes.get(g.id) })),
      total,
      f,
    );
  }

  async obtenerGarante(id: number) {
    const g = await this.prisma.garante.findUnique({
      where: { id },
      include: {
        prestamos: {
          include: {
            prestamo: {
              select: {
                id: true,
                numero: true,
                estado: true,
                monto: true,
                saldoCapital: true,
                cliente: {
                  select: {
                    nombres: true,
                    apellidoPaterno: true,
                    apellidoMaterno: true,
                  },
                },
              },
            },
          },
        },
      },
    });
    if (!g) throw new NotFoundException('Garante no encontrado');
    return g;
  }

  async crearGarante(dto: CrearGaranteDto) {
    validarFechaNacimiento(dto.fechaNacimiento);
    const g = await this.prisma.garante.create({
      data: {
        ...dto,
        complemento: dto.complemento ?? '',
        fechaNacimiento: dto.fechaNacimiento
          ? aFecha(dto.fechaNacimiento)
          : undefined,
      },
    });
    await this.bitacora.registrar('CREAR', 'Garante', g.id, { ci: g.ci });
    return g;
  }

  async actualizarGarante(id: number, dto: ActualizarGaranteDto) {
    validarFechaNacimiento(dto.fechaNacimiento);
    if (!(await this.prisma.garante.count({ where: { id } })))
      throw new NotFoundException('Garante no encontrado');
    const g = await this.prisma.garante.update({
      where: { id },
      data: {
        ...dto,
        fechaNacimiento: dto.fechaNacimiento
          ? aFecha(dto.fechaNacimiento)
          : undefined,
      },
    });
    await this.bitacora.registrar('ACTUALIZAR', 'Garante', id, { ...dto });
    return g;
  }
}
