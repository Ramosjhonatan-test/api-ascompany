import { CERO, dec, r2, sumar } from './dinero.js';
const CONCEPTOS = ['mora', 'interes', 'costo', 'capital'];
export const deudaCuota = (c) => sumar(CONCEPTOS.map((k) => c[k]));
export function aplicarPago(cuotasPendientes, monto) {
    let restante = r2(monto);
    if (restante.lte(0))
        throw new Error('El monto del pago debe ser mayor a cero');
    const ordenadas = [...cuotasPendientes].sort((a, b) => a.numero - b.numero);
    const deudaTotal = sumar(ordenadas.map(deudaCuota));
    if (restante.gt(deudaTotal)) {
        throw new Error(`El pago (${restante.toFixed(2)}) supera la deuda total (${deudaTotal.toFixed(2)})`);
    }
    const detalle = [];
    for (const cuota of ordenadas) {
        if (restante.lte(0))
            break;
        const aplicado = { mora: CERO, interes: CERO, costo: CERO, capital: CERO };
        for (const k of CONCEPTOS) {
            const pendiente = dec(cuota[k]);
            const parte = Dec_min(pendiente, restante);
            aplicado[k] = parte;
            restante = restante.minus(parte);
        }
        const total = sumar(Object.values(aplicado));
        if (total.gt(0)) {
            detalle.push({
                cuotaId: cuota.cuotaId,
                numero: cuota.numero,
                ...aplicado,
                cancelada: total.eq(deudaCuota(cuota)),
            });
        }
    }
    return {
        detalle,
        totalMora: sumar(detalle.map((d) => d.mora)),
        totalInteres: sumar(detalle.map((d) => d.interes)),
        totalCosto: sumar(detalle.map((d) => d.costo)),
        totalCapital: sumar(detalle.map((d) => d.capital)),
    };
}
function Dec_min(a, b) {
    return a.lt(b) ? a : b;
}
//# sourceMappingURL=prelacion-pago.js.map