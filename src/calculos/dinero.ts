import { Decimal } from 'decimal.js';

/**
 * Aritmética monetaria exacta. Nunca se usa `number` para dinero:
 * 0.1 + 0.2 !== 0.3 en coma flotante, y el error se repite en cada cuota.
 */
export const D = Decimal.clone({
  precision: 40,
  rounding: Decimal.ROUND_HALF_UP,
});
export type Dec = InstanceType<typeof D>;
export type Numerico = Dec | number | string;

export const dec = (v: Numerico): Dec => new D(v);

/** Redondea a centavos (2 decimales, mitad hacia arriba). */
export const r2 = (v: Numerico): Dec =>
  dec(v).toDecimalPlaces(2, D.ROUND_HALF_UP);

export const CERO = new D(0);

export const sumar = (valores: Numerico[]): Dec =>
  valores.reduce<Dec>((acc, v) => acc.plus(v), CERO);
