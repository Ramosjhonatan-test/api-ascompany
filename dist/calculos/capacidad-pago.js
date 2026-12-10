import { dec, r2 } from './dinero.js';
export function calcularCapacidadPago(d) {
    const saldoDisponible = r2(dec(d.ventasMensuales)
        .minus(d.costoVentas)
        .minus(d.gastosOperativos)
        .minus(d.gastosFamiliares)
        .plus(d.otrosIngresos ?? 0)
        .minus(d.otrasDeudas ?? 0));
    const margen = dec(d.margenSeguridad ?? '0.20');
    const capacidadPago = saldoDisponible.gt(0)
        ? r2(saldoDisponible.times(dec(1).minus(margen)))
        : dec(0);
    return { saldoDisponible, capacidadPago };
}
export function superaCapacidad(cuota, capacidadPago) {
    return dec(cuota).gt(capacidadPago);
}
//# sourceMappingURL=capacidad-pago.js.map