import { CERO, dec, r2 } from './dinero.js';
import { diferenciaDias } from './fechas.js';
export const TRAMOS_MORA_DEFECTO = [
    { diasDesde: 1, diasHasta: 30, tasaAnual: '0.15' },
    { diasDesde: 31, diasHasta: 60, tasaAnual: '0.25' },
    { diasDesde: 61, diasHasta: 90, tasaAnual: '0.35' },
    { diasDesde: 91, diasHasta: null, tasaAnual: '0.45' },
];
export const CATEGORIAS_CARTERA_DEFECTO = [
    { codigo: 'VIGENTE', diasDesde: 0, diasHasta: 30 },
    { codigo: 'VENCIDA', diasDesde: 31, diasHasta: 90 },
    { codigo: 'EJECUCION', diasDesde: 91, diasHasta: 360 },
    { codigo: 'CASTIGO', diasDesde: 361, diasHasta: null },
];
export function diasAtraso(fechaVencimiento, fechaCorte) {
    return Math.max(0, diferenciaDias(fechaVencimiento, fechaCorte));
}
const enRango = (dias, desde, hasta) => dias >= desde && (hasta === null || dias <= hasta);
export function tasaMoraAnual(dias, tramos = TRAMOS_MORA_DEFECTO) {
    const tramo = tramos.find((t) => enRango(dias, t.diasDesde, t.diasHasta));
    return tramo ? dec(tramo.tasaAnual) : CERO;
}
export function interesPenal(params) {
    const { diasAtraso: dias, baseDias = 360 } = params;
    if (dias <= 0 || dec(params.base).lte(0))
        return CERO;
    const tasa = tasaMoraAnual(dias, params.tramos);
    return r2(dec(params.base).times(tasa).times(dias).div(baseDias));
}
export function clasificarCartera(dias, categorias = CATEGORIAS_CARTERA_DEFECTO) {
    const c = categorias.find((x) => enRango(dias, x.diasDesde, x.diasHasta));
    if (!c)
        throw new Error(`No hay categoría de cartera para ${dias} días`);
    return c.codigo;
}
export function indiceMora(carteraEnMora, carteraTotal) {
    const total = dec(carteraTotal);
    if (total.isZero())
        return CERO;
    return r2(dec(carteraEnMora).div(total).times(100));
}
//# sourceMappingURL=mora.js.map