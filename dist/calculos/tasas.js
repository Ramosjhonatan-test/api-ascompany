import { dec } from './dinero.js';
export const MESES_POR_PERIODO = {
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
export function tasaPorPeriodo(tem, frecuencia) {
    return dec(tem).times(MESES_POR_PERIODO[frecuencia]);
}
export function tasaAnualNominal(tem) {
    return dec(tem).times(12);
}
//# sourceMappingURL=tasas.js.map