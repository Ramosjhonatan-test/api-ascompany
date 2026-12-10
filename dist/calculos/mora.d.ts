import { type Dec, type Numerico } from './dinero.js';
import type { FechaISO } from './tipos.js';
export interface TramoMora {
    diasDesde: number;
    diasHasta: number | null;
    tasaAnual: Numerico;
}
export declare const TRAMOS_MORA_DEFECTO: TramoMora[];
export type CodigoCartera = 'VIGENTE' | 'VENCIDA' | 'EJECUCION' | 'CASTIGO';
export interface CategoriaCartera {
    codigo: CodigoCartera;
    diasDesde: number;
    diasHasta: number | null;
}
export declare const CATEGORIAS_CARTERA_DEFECTO: CategoriaCartera[];
export declare function diasAtraso(fechaVencimiento: FechaISO, fechaCorte: FechaISO): number;
export declare function tasaMoraAnual(dias: number, tramos?: TramoMora[]): Dec;
export declare function interesPenal(params: {
    base: Numerico;
    diasAtraso: number;
    tramos?: TramoMora[];
    baseDias?: number;
}): Dec;
export declare function clasificarCartera(dias: number, categorias?: CategoriaCartera[]): CodigoCartera;
export declare function indiceMora(carteraEnMora: Numerico, carteraTotal: Numerico): Dec;
