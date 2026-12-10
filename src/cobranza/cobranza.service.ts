import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BitacoraService } from '../bitacora/bitacora.service.js';
import {
  sumarDias,
  type CodigoCartera,
  type FechaISO,
} from '../calculos/index.js';
import { contexto } from '../comun/contexto.js';
import {
  aFecha,
  aISO,
  hoyISO,
  paginar,
  resultadoPaginado,
  type PaginacionDto,
} from '../comun/util.js';
import type {
  Prisma,
  ResultadoGestion,
  TipoGestion,
} from '../generated/prisma/client.js';
import { EstadoCuentaService } from '../prestamos/estado-cuenta.service.js';
import { ESTADOS_ACTIVOS } from '../prestamos/prestamos.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

const f2 = (v: { toFixed(n: number): string }) => v.toFixed(2);
const nombre = (c: {
  nombres: string;
  apellidoPaterno: string | null;
  apellidoMaterno: string | null;
}) =>
  [c.nombres, c.apellidoPaterno, c.apellidoMaterno].filter(Boolean).join(' ');

export interface FilaCartera {
  prestamoId: number;
  numero: string;
  cliente: string;
  ci: string;
  celular: string | null;
  asesor: string;
  producto: string;
  estado: string;
  saldoCapital: string;
  cuotasVencidas: number;
  diasAtraso: number;
  categoria: CodigoCartera;
  capitalVencido: string;
  moraPendiente: string;
  totalVencido: string;
  totalPendiente: string;
  ultimaGestion: {
    fecha: Date;
    tipo: TipoGestion;
    resultado: ResultadoGestion;
    fechaCompromiso: FechaISO | null;
  } | null;
}

@Injectable()
export class CobranzaService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bitacora: BitacoraService,
    private readonly estadoCuenta: EstadoCuentaService,
  ) {}

  /**
   * Estado de cuenta de todos los préstamos activos a una fecha (cartera completa).
   * Se usa en cobranza y en el panel de indicadores.
   */
  async cartera(
    fechaCorte: FechaISO = hoyISO(),
    filtro: Prisma.PrestamoWhereInput = {},
  ): Promise<FilaCartera[]> {
    const reglas = await this.estadoCuenta.reglas();
    const prestamos = await this.prisma.prestamo.findMany({
      where: { estado: { in: ESTADOS_ACTIVOS }, ...filtro },
      include: {
        cuotas: true,
        cliente: {
          select: {
            ci: true,
            nombres: true,
            apellidoPaterno: true,
            apellidoMaterno: true,
            celular: true,
          },
        },
        asesor: { select: { nombres: true, apellidos: true } },
        producto: { select: { nombre: true } },
        gestiones: { orderBy: { fecha: 'desc' }, take: 1 },
      },
    });

    const filas: FilaCartera[] = [];
    for (const p of prestamos) {
      const { resumen } = await this.estadoCuenta.calcular(
        p.cuotas,
        fechaCorte,
        reglas,
      );
      const g = p.gestiones[0];
      filas.push({
        prestamoId: p.id,
        numero: p.numero,
        cliente: nombre(p.cliente),
        ci: p.cliente.ci,
        celular: p.cliente.celular,
        asesor: `${p.asesor.nombres} ${p.asesor.apellidos}`,
        producto: p.producto.nombre,
        estado: p.estado,
        saldoCapital: f2(resumen.capitalPendiente),
        cuotasVencidas: resumen.cuotasVencidas,
        diasAtraso: resumen.diasAtrasoMaximo,
        categoria: resumen.categoria,
        capitalVencido: f2(resumen.capitalVencido),
        moraPendiente: f2(resumen.moraPendiente),
        totalVencido: f2(resumen.totalVencido),
        totalPendiente: f2(resumen.totalPendiente),
        ultimaGestion: g
          ? {
              fecha: g.fecha,
              tipo: g.tipo,
              resultado: g.resultado,
              fechaCompromiso: g.fechaCompromiso
                ? aISO(g.fechaCompromiso)
                : null,
            }
          : null,
      });
    }
    return filas;
  }

  /** Préstamos con al menos una cuota vencida, del más atrasado al menos atrasado. */
  async carteraEnMora(f: {
    categoria?: CodigoCartera;
    asesorId?: number;
    buscar?: string;
    fechaCorte?: FechaISO;
  }) {
    const filas = (
      await this.cartera(
        f.fechaCorte,
        f.asesorId ? { asesorId: f.asesorId } : {},
      )
    )
      .filter((x) => x.cuotasVencidas > 0)
      .filter((x) => !f.categoria || x.categoria === f.categoria)
      .filter((x) => {
        if (!f.buscar) return true;
        const b = f.buscar.toLowerCase();
        return (
          x.cliente.toLowerCase().includes(b) ||
          x.ci.includes(b) ||
          x.numero.toLowerCase().includes(b)
        );
      })
      .sort((a, b) => b.diasAtraso - a.diasAtraso);
    return {
      fechaCorte: f.fechaCorte ?? hoyISO(),
      total: filas.length,
      datos: filas,
    };
  }

  /** Cuotas que vencen en los próximos días (para recordatorios antes del vencimiento). */
  async vencimientosProximos(dias = 7) {
    const hoy = hoyISO();
    const cuotas = await this.prisma.cuota.findMany({
      where: {
        estado: { in: ['PENDIENTE', 'PARCIAL'] },
        fechaVencimiento: {
          gte: aFecha(hoy),
          lte: aFecha(sumarDias(hoy, dias)),
        },
        prestamo: { estado: { in: ESTADOS_ACTIVOS } },
      },
      orderBy: { fechaVencimiento: 'asc' },
      include: {
        prestamo: {
          select: {
            id: true,
            numero: true,
            cliente: {
              select: {
                ci: true,
                nombres: true,
                apellidoPaterno: true,
                apellidoMaterno: true,
                celular: true,
              },
            },
          },
        },
      },
    });
    return cuotas.map((c) => ({
      cuotaId: c.id,
      numero: c.numero,
      fechaVencimiento: aISO(c.fechaVencimiento),
      total: c.total.toFixed(2),
      pendiente: c.total
        .minus(c.capitalPagado)
        .minus(c.interesPagado)
        .minus(c.costoPagado)
        .toFixed(2),
      prestamoId: c.prestamo.id,
      numeroPrestamo: c.prestamo.numero,
      cliente: nombre(c.prestamo.cliente),
      ci: c.prestamo.cliente.ci,
      celular: c.prestamo.cliente.celular,
    }));
  }

  // ─── Gestiones de cobranza ───

  async listarGestiones(
    f: PaginacionDto & { prestamoId?: number; usuarioId?: number },
  ) {
    const where: Prisma.GestionCobranzaWhereInput = {
      prestamoId: f.prestamoId,
      usuarioId: f.usuarioId,
    };
    const [datos, total] = await this.prisma.$transaction([
      this.prisma.gestionCobranza.findMany({
        where,
        orderBy: { fecha: 'desc' },
        ...paginar(f),
        include: {
          usuario: { select: { nombres: true, apellidos: true } },
          cuota: { select: { numero: true } },
          prestamo: {
            select: {
              id: true,
              numero: true,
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
      }),
      this.prisma.gestionCobranza.count({ where }),
    ]);
    return resultadoPaginado(
      datos.map((g) => ({
        ...g,
        fechaCompromiso: g.fechaCompromiso ? aISO(g.fechaCompromiso) : null,
      })),
      total,
      f,
    );
  }

  async crearGestion(dto: {
    prestamoId: number;
    cuotaId?: number;
    tipo: TipoGestion;
    resultado: ResultadoGestion;
    fechaCompromiso?: string;
    montoCompromiso?: number;
    observaciones?: string;
  }) {
    const p = await this.prisma.prestamo.findUnique({
      where: { id: dto.prestamoId },
    });
    if (!p) throw new NotFoundException('Préstamo no encontrado');
    if (
      dto.cuotaId &&
      !(await this.prisma.cuota.count({
        where: { id: dto.cuotaId, prestamoId: p.id },
      }))
    ) {
      throw new BadRequestException('La cuota no pertenece al préstamo');
    }
    if (dto.resultado === 'PROMESA_PAGO' && !dto.fechaCompromiso) {
      throw new BadRequestException(
        'Indique la fecha en que el cliente se comprometió a pagar',
      );
    }
    const g = await this.prisma.gestionCobranza.create({
      data: {
        prestamoId: p.id,
        cuotaId: dto.cuotaId,
        usuarioId: contexto.actual().usuario!.id,
        tipo: dto.tipo,
        resultado: dto.resultado,
        fechaCompromiso: dto.fechaCompromiso
          ? aFecha(dto.fechaCompromiso)
          : undefined,
        montoCompromiso: dto.montoCompromiso,
        observaciones: dto.observaciones,
      },
    });
    await this.bitacora.registrar('CREAR', 'GestionCobranza', g.id, {
      prestamo: p.numero,
      tipo: dto.tipo,
      resultado: dto.resultado,
    });
    return g;
  }
}
