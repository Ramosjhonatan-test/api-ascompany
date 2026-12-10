import { type Dec, type Numerico } from './dinero.js';
import { type OpcionesCalendario } from './fechas.js';
import type { FechaISO, Frecuencia, SistemaAmortizacion } from './tipos.js';
export interface DatosPlanPagos {
    monto: Numerico;
    tasaMensual: Numerico;
    frecuencia: Frecuencia;
    numeroCuotas: number;
    sistema: SistemaAmortizacion;
    fechaDesembolso: FechaISO;
    fechaPrimeraCuota?: FechaISO;
    costoFijoTotal?: Numerico;
    tasaAdicional?: Numerico;
    calendario?: OpcionesCalendario;
}
export interface CuotaPlan {
    numero: number;
    fechaVencimiento: FechaISO;
    saldoInicial: Dec;
    capital: Dec;
    interes: Dec;
    costoAdicional: Dec;
    total: Dec;
    saldoFinal: Dec;
}
export interface PlanPagos {
    tasaPeriodo: Dec;
    cuotas: CuotaPlan[];
    totalCapital: Dec;
    totalInteres: Dec;
    totalCostos: Dec;
    totalPagar: Dec;
}
export declare function cuotaFrancesa(monto: Numerico, tasaPeriodo: Numerico, n: number): Dec;
export declare function generarPlanPagos(d: DatosPlanPagos): PlanPagos;
