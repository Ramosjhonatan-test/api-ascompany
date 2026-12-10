import { dec, type Dec, type Numerico } from './dinero.js';
import type { Frecuencia } from './tipos.js';

/**
 * Cuántos meses (o fracción de mes) abarca cada periodo de pago.
 * Regla de la plantilla "Plan de Pagos v.3" de ASCOMPANY: la tasa por periodo
 * se obtiene de la TEM con interés simple (semanal = TEM/4, quincenal = TEM/2,
 * bimestral = TEM×2, …). DIARIA (TEM/30) es un supuesto: la plantilla no la calcula.
 */
export const MESES_POR_PERIODO: Record<Frecuencia, Numerico> = {
  DIARIA: dec(1).div(30),
  SEMANAL: dec(1).div(4),
  QUINCENAL: dec(1).div(2),
  MENSUAL: 1,
  BIMESTRAL: 2,
  TRIMESTRAL: 3,
  CUATRIMESTRAL: 4,
  SEMESTRAL: 6,
  ANUAL: 12,
};

/** Tasa de interés por periodo de pago a partir de la tasa efectiva mensual (TEM). */
export function tasaPorPeriodo(tem: Numerico, frecuencia: Frecuencia): Dec {
  return dec(tem).times(MESES_POR_PERIODO[frecuencia]);
}

/** Tasa anual que muestra la plantilla (TEM × 12, nominal). */
export function tasaAnualNominal(tem: Numerico): Dec {
  return dec(tem).times(12);
}
