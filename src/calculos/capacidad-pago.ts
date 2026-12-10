import { dec, r2, type Dec, type Numerico } from './dinero.js';

export interface DatosEvaluacion {
  ventasMensuales: Numerico;
  costoVentas: Numerico;
  gastosOperativos: Numerico;
  gastosFamiliares: Numerico;
  otrosIngresos?: Numerico;
  otrasDeudas?: Numerico;
  /** Margen de seguridad como fracción (0.20 = 20 %, formulario de evaluación). */
  margenSeguridad?: Numerico;
}

/**
 * Formulario "Evaluación socioeconómica y de riesgo crediticio":
 * saldo disponible = ventas − costo de ventas − gastos operativos − gastos familiares
 *                    + otros ingresos − otras deudas
 * capacidad de pago = saldo disponible × (1 − margen de seguridad)
 */
export function calcularCapacidadPago(d: DatosEvaluacion): {
  saldoDisponible: Dec;
  capacidadPago: Dec;
} {
  const saldoDisponible = r2(
    dec(d.ventasMensuales)
      .minus(d.costoVentas)
      .minus(d.gastosOperativos)
      .minus(d.gastosFamiliares)
      .plus(d.otrosIngresos ?? 0)
      .minus(d.otrasDeudas ?? 0),
  );
  const margen = dec(d.margenSeguridad ?? '0.20');
  const capacidadPago = saldoDisponible.gt(0)
    ? r2(saldoDisponible.times(dec(1).minus(margen)))
    : dec(0);
  return { saldoDisponible, capacidadPago };
}

/** true si la cuota supera la capacidad de pago (el sistema muestra una advertencia). */
export function superaCapacidad(
  cuota: Numerico,
  capacidadPago: Numerico,
): boolean {
  return dec(cuota).gt(capacidadPago);
}
