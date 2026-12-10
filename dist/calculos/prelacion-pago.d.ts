import { type Dec, type Numerico } from './dinero.js';
export interface SaldoCuota {
    cuotaId: number;
    numero: number;
    mora: Numerico;
    interes: Numerico;
    costo: Numerico;
    capital: Numerico;
}
export interface AplicacionCuota {
    cuotaId: number;
    numero: number;
    mora: Dec;
    interes: Dec;
    costo: Dec;
    capital: Dec;
    cancelada: boolean;
}
export interface ResultadoAplicacion {
    detalle: AplicacionCuota[];
    totalMora: Dec;
    totalInteres: Dec;
    totalCosto: Dec;
    totalCapital: Dec;
}
export declare const deudaCuota: (c: SaldoCuota) => Dec;
export declare function aplicarPago(cuotasPendientes: SaldoCuota[], monto: Numerico): ResultadoAplicacion;
