import { type Dec, type Numerico } from './dinero.js';
export interface DatosEvaluacion {
    ventasMensuales: Numerico;
    costoVentas: Numerico;
    gastosOperativos: Numerico;
    gastosFamiliares: Numerico;
    otrosIngresos?: Numerico;
    otrasDeudas?: Numerico;
    margenSeguridad?: Numerico;
}
export declare function calcularCapacidadPago(d: DatosEvaluacion): {
    saldoDisponible: Dec;
    capacidadPago: Dec;
};
export declare function superaCapacidad(cuota: Numerico, capacidadPago: Numerico): boolean;
