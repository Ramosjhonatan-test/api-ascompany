import { type Dec, type Numerico } from './dinero.js';
import { type CategoriaCartera, type CodigoCartera, type TramoMora } from './mora.js';
import type { SaldoCuota } from './prelacion-pago.js';
import type { FechaISO } from './tipos.js';
export type EstadoCuotaBD = 'PENDIENTE' | 'PARCIAL' | 'PAGADA' | 'REPROGRAMADA';
export interface CuotaRegistrada {
    id: number;
    numero: number;
    fechaVencimiento: FechaISO;
    capital: Numerico;
    interes: Numerico;
    costoAdicional: Numerico;
    capitalPagado: Numerico;
    interesPagado: Numerico;
    costoPagado: Numerico;
    moraPagada: Numerico;
    estado: EstadoCuotaBD;
}
export interface ReglasMora {
    tramos?: TramoMora[];
    categorias?: CategoriaCartera[];
    baseDias?: number;
    cargoFijo?: Numerico;
}
export interface Pendiente {
    capital: Dec;
    interes: Dec;
    costo: Dec;
    mora: Dec;
    total: Dec;
}
export interface CuotaEstado {
    id: number;
    numero: number;
    fechaVencimiento: FechaISO;
    estado: EstadoCuotaBD;
    diasAtraso: number;
    vencida: boolean;
    moraGenerada: Dec;
    pendiente: Pendiente;
}
export interface ResumenCuenta {
    fechaCorte: FechaISO;
    capitalPendiente: Dec;
    interesPendiente: Dec;
    costoPendiente: Dec;
    moraPendiente: Dec;
    totalPendiente: Dec;
    totalVencido: Dec;
    capitalVencido: Dec;
    cuotasPagadas: number;
    cuotasPendientes: number;
    cuotasVencidas: number;
    diasAtrasoMaximo: number;
    categoria: CodigoCartera;
    proximaCuota: {
        numero: number;
        fechaVencimiento: FechaISO;
        total: Dec;
    } | null;
}
export declare function calcularEstadoCuenta(cuotas: CuotaRegistrada[], fechaCorte: FechaISO, reglas?: ReglasMora): {
    cuotas: CuotaEstado[];
    resumen: ResumenCuenta;
};
export declare function saldosParaPago(estado: CuotaEstado[]): SaldoCuota[];
