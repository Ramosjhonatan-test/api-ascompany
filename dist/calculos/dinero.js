import { Decimal } from 'decimal.js';
export const D = Decimal.clone({
    precision: 40,
    rounding: Decimal.ROUND_HALF_UP,
});
export const dec = (v) => new D(v);
export const r2 = (v) => dec(v).toDecimalPlaces(2, D.ROUND_HALF_UP);
export const CERO = new D(0);
export const sumar = (valores) => valores.reduce((acc, v) => acc.plus(v), CERO);
//# sourceMappingURL=dinero.js.map