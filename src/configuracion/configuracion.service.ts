import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BitacoraService } from '../bitacora/bitacora.service.js';
import type {
  CategoriaCartera,
  CodigoCartera,
  OpcionesCalendario,
  TramoMora,
} from '../calculos/index.js';
import { aFecha, aISO } from '../comun/util.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  ActualizarProductoDto,
  CrearFeriadoDto,
  CrearProductoDto,
  TramoMoraDto,
} from './configuracion.dto.js';

/** Parámetros cuyo valor debe ser numérico. */
const NUMERICOS = new Set([
  'margen_seguridad',
  'mora_base_dias',
  'mora_cargo_fijo_cuota',
]);

/** Reglas del negocio guardadas en BD (tasas de mora, feriados, parámetros), configurables sin tocar código. */
@Injectable()
export class ConfiguracionService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bitacora: BitacoraService,
  ) {}

  async parametro(clave: string, porDefecto: string): Promise<string> {
    const p = await this.prisma.parametro.findUnique({ where: { clave } });
    return p?.valor?.trim() || porDefecto;
  }

  async tramosMora(): Promise<TramoMora[]> {
    const t = await this.prisma.tramoMora.findMany({
      where: { activo: true },
      orderBy: { diasDesde: 'asc' },
    });
    return t.map((x) => ({
      diasDesde: x.diasDesde,
      diasHasta: x.diasHasta,
      tasaAnual: x.tasaAnual.toString(),
    }));
  }

  async categoriasCartera(): Promise<CategoriaCartera[]> {
    const c = await this.prisma.categoriaCartera.findMany({
      orderBy: { orden: 'asc' },
    });
    return c.map((x) => ({
      codigo: x.codigo as CodigoCartera,
      diasDesde: x.diasDesde,
      diasHasta: x.diasHasta,
    }));
  }

  async calendario(): Promise<OpcionesCalendario> {
    const [feriados, noHabiles] = await Promise.all([
      this.prisma.feriado.findMany({ select: { fecha: true } }),
      this.parametro('dias_no_habiles', '0,6'),
    ]);
    return {
      feriados: feriados.map((f) => aISO(f.fecha)),
      diasNoHabiles: noHabiles
        .split(',')
        .map((d) => Number(d.trim()))
        .filter((d) => Number.isInteger(d) && d >= 0 && d <= 6),
    };
  }

  /** Reglas de mora en un solo objeto (para estado de cuenta y cobranza). */
  async reglasMora() {
    const [tramos, categorias, baseDias, cargoFijo] = await Promise.all([
      this.tramosMora(),
      this.categoriasCartera(),
      this.parametro('mora_base_dias', '360'),
      this.parametro('mora_cargo_fijo_cuota', '0'),
    ]);
    return { tramos, categorias, baseDias: Number(baseDias), cargoFijo };
  }

  // ─── Productos ───

  productos(soloActivos = false) {
    return this.prisma.producto.findMany({
      where: soloActivos ? { activo: true } : undefined,
      orderBy: { id: 'asc' },
    });
  }

  async crearProducto(dto: CrearProductoDto) {
    this.validarRangos(dto);
    const p = await this.prisma.producto.create({ data: dto });
    await this.bitacora.registrar('CREAR', 'Producto', p.id, { ...dto });
    return p;
  }

  async actualizarProducto(id: number, dto: ActualizarProductoDto) {
    const actual = await this.prisma.producto.findUnique({ where: { id } });
    if (!actual) throw new NotFoundException('Producto no encontrado');
    this.validarRangos({
      montoMinimo: dto.montoMinimo ?? actual.montoMinimo?.toNumber(),
      montoMaximo: dto.montoMaximo ?? actual.montoMaximo?.toNumber(),
      plazoMinimo: dto.plazoMinimo ?? actual.plazoMinimo ?? undefined,
      plazoMaximo: dto.plazoMaximo ?? actual.plazoMaximo ?? undefined,
    });
    const p = await this.prisma.producto.update({ where: { id }, data: dto });
    await this.bitacora.registrar('ACTUALIZAR', 'Producto', id, { ...dto });
    return p;
  }

  private validarRangos(d: {
    montoMinimo?: number;
    montoMaximo?: number;
    plazoMinimo?: number;
    plazoMaximo?: number;
  }) {
    if (
      d.montoMinimo != null &&
      d.montoMaximo != null &&
      d.montoMinimo > d.montoMaximo
    ) {
      throw new BadRequestException(
        'El monto mínimo no puede ser mayor al máximo',
      );
    }
    if (
      d.plazoMinimo != null &&
      d.plazoMaximo != null &&
      d.plazoMinimo > d.plazoMaximo
    ) {
      throw new BadRequestException(
        'El plazo mínimo no puede ser mayor al máximo',
      );
    }
  }

  // ─── Tramos de mora ───

  listarTramos() {
    return this.prisma.tramoMora.findMany({ orderBy: { diasDesde: 'asc' } });
  }

  /** Reemplaza todos los tramos; deben ser continuos desde el día 1 y el último sin límite. */
  async reemplazarTramos(tramos: TramoMoraDto[]) {
    const ordenados = [...tramos].sort((a, b) => a.diasDesde - b.diasDesde);
    let esperado = 1;
    ordenados.forEach((t, i) => {
      const ultimo = i === ordenados.length - 1;
      if (t.diasDesde !== esperado)
        throw new BadRequestException(
          `Los tramos deben ser continuos: se esperaba comenzar en el día ${esperado}`,
        );
      if (ultimo && t.diasHasta != null)
        throw new BadRequestException(
          'El último tramo no debe tener límite superior',
        );
      if (!ultimo && (t.diasHasta == null || t.diasHasta < t.diasDesde))
        throw new BadRequestException('Rango de días inválido');
      esperado = (t.diasHasta ?? 0) + 1;
    });
    await this.prisma.$transaction([
      this.prisma.tramoMora.deleteMany(),
      this.prisma.tramoMora.createMany({
        data: ordenados.map((t) => ({
          diasDesde: t.diasDesde,
          diasHasta: t.diasHasta ?? null,
          tasaAnual: t.tasaAnual,
        })),
      }),
    ]);
    await this.bitacora.registrar('ACTUALIZAR', 'TramoMora', null, {
      tramos: ordenados,
    });
    return this.listarTramos();
  }

  listarCategorias() {
    return this.prisma.categoriaCartera.findMany({ orderBy: { orden: 'asc' } });
  }

  // ─── Feriados ───

  async listarFeriados(anio?: number) {
    const f = await this.prisma.feriado.findMany({
      where: anio
        ? {
            fecha: {
              gte: aFecha(`${anio}-01-01`),
              lte: aFecha(`${anio}-12-31`),
            },
          }
        : undefined,
      orderBy: { fecha: 'asc' },
    });
    return f.map((x) => ({ ...x, fecha: aISO(x.fecha) }));
  }

  async crearFeriado(dto: CrearFeriadoDto) {
    const f = await this.prisma.feriado.create({
      data: { fecha: aFecha(dto.fecha), descripcion: dto.descripcion },
    });
    await this.bitacora.registrar('CREAR', 'Feriado', f.id, { ...dto });
    return { ...f, fecha: dto.fecha };
  }

  async eliminarFeriado(id: number) {
    const f = await this.prisma.feriado.delete({ where: { id } });
    await this.bitacora.registrar('ELIMINAR', 'Feriado', id, {
      fecha: aISO(f.fecha),
    });
    return { mensaje: 'Feriado eliminado' };
  }

  // ─── Parámetros ───

  listarParametros() {
    return this.prisma.parametro.findMany({ orderBy: { clave: 'asc' } });
  }

  async actualizarParametros(parametros: { clave: string; valor: string }[]) {
    for (const p of parametros) {
      const existe = await this.prisma.parametro.findUnique({
        where: { clave: p.clave },
      });
      if (!existe)
        throw new BadRequestException(`Parámetro desconocido: ${p.clave}`);
      if (
        NUMERICOS.has(p.clave) &&
        (p.valor.trim() === '' ||
          Number.isNaN(Number(p.valor)) ||
          Number(p.valor) < 0)
      ) {
        throw new BadRequestException(
          `El parámetro ${p.clave} debe ser un número positivo`,
        );
      }
      if (p.clave === 'margen_seguridad' && Number(p.valor) >= 1) {
        throw new BadRequestException(
          'El margen de seguridad es una fracción (0.20 = 20 %)',
        );
      }
    }
    await this.prisma.$transaction(
      parametros.map((p) =>
        this.prisma.parametro.update({
          where: { clave: p.clave },
          data: { valor: p.valor.trim() },
        }),
      ),
    );
    await this.bitacora.registrar('ACTUALIZAR', 'Parametro', null, {
      parametros,
    });
    return this.listarParametros();
  }
}
