import { CERO, dec, r2, type Dec, type Numerico } from './dinero.js';
import { diferenciaDias } from './fechas.js';
import type { FechaISO } from './tipos.js';

export interface TramoMora {
  diasDesde: number;
  /** null = sin límite superior */
  diasHasta: number | null;
  /** Tasa anual como fracción (0.15 = 15 %). */
  tasaAnual: Numerico;
}

/** Tramos de la "Planilla de Mora v.3" de ASCOMPANY (valores por defecto, configurables en BD). */
export const TRAMOS_MORA_DEFECTO: TramoMora[] = [
  { diasDesde: 1, diasHasta: 30, tasaAnual: '0.15' },
  { diasDesde: 31, diasHasta: 60, tasaAnual: '0.25' },
  { diasDesde: 61, diasHasta: 90, tasaAnual: '0.35' },
  { diasDesde: 91, diasHasta: null, tasaAnual: '0.45' },
];

export type CodigoCartera = 'VIGENTE' | 'VENCIDA' | 'EJECUCION' | 'CASTIGO';

export interface CategoriaCartera {
  codigo: CodigoCartera;
  diasDesde: number;
  diasHasta: number | null;
}

/** Hoja "Cuotas" del Excel: vigente hasta 30, vencida 31–90, ejecución 91–360, castigo después. */
export const CATEGORIAS_CARTERA_DEFECTO: CategoriaCartera[] = [
  { codigo: 'VIGENTE', diasDesde: 0, diasHasta: 30 },
  { codigo: 'VENCIDA', diasDesde: 31, diasHasta: 90 },
  { codigo: 'EJECUCION', diasDesde: 91, diasHasta: 360 },
  { codigo: 'CASTIGO', diasDesde: 361, diasHasta: null },
];

/** Días de atraso de una cuota a la fecha de corte (0 si aún no venció). */
export function diasAtraso(
  fechaVencimiento: FechaISO,
  fechaCorte: FechaISO,
): number {
  return Math.max(0, diferenciaDias(fechaVencimiento, fechaCorte));
}

const enRango = (dias: number, desde: number, hasta: number | null) =>
  dias >= desde && (hasta === null || dias <= hasta);

export function tasaMoraAnual(
  dias: number,
  tramos: TramoMora[] = TRAMOS_MORA_DEFECTO,
): Dec {
  const tramo = tramos.find((t) => enRango(dias, t.diasDesde, t.diasHasta));
  return tramo ? dec(tramo.tasaAnual) : CERO;
}

/**
 * Interés penal por mora de una cuota:
 *   base × tasa anual del tramo × días de atraso / 360
 * La base es el capital vencido de la cuota (decisión inicial; configurable más adelante).
 */
export function interesPenal(params: {
  base: Numerico;
  diasAtraso: number;
  tramos?: TramoMora[];
  baseDias?: number;
}): Dec {
  const { diasAtraso: dias, baseDias = 360 } = params;
  if (dias <= 0 || dec(params.base).lte(0)) return CERO;
  const tasa = tasaMoraAnual(dias, params.tramos);
  return r2(dec(params.base).times(tasa).times(dias).div(baseDias));
}

export function clasificarCartera(
  dias: number,
  categorias: CategoriaCartera[] = CATEGORIAS_CARTERA_DEFECTO,
): CodigoCartera {
  const c = categorias.find((x) => enRango(dias, x.diasDesde, x.diasHasta));
  if (!c) throw new Error(`No hay categoría de cartera para ${dias} días`);
  return c.codigo;
}

/** Índice de mora (%) = cartera en mora / cartera total × 100. */
export function indiceMora(
  carteraEnMora: Numerico,
  carteraTotal: Numerico,
): Dec {
  const total = dec(carteraTotal);
  if (total.isZero()) return CERO;
  return r2(dec(carteraEnMora).div(total).times(100));
}
