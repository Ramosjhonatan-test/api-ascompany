import type { FechaISO, Frecuencia } from './tipos.js';
export declare function parseFecha(f: FechaISO): Date;
export declare function formatFecha(d: Date): FechaISO;
export declare function sumarDias(f: FechaISO, dias: number): FechaISO;
export declare function sumarMeses(f: FechaISO, meses: number): FechaISO;
export declare function diferenciaDias(a: FechaISO, b: FechaISO): number;
export interface OpcionesCalendario {
    feriados?: Iterable<FechaISO>;
    diasNoHabiles?: number[];
}
export declare function esHabil(f: FechaISO, feriados: Set<FechaISO>, noHabiles: number[]): boolean;
export declare function siguienteHabil(f: FechaISO, feriados: Set<FechaISO>, noHabiles: number[]): FechaISO;
export declare function calcularFechasVencimiento(params: {
    fechaDesembolso: FechaISO;
    frecuencia: Frecuencia;
    numeroCuotas: number;
    fechaPrimeraCuota?: FechaISO;
    calendario?: OpcionesCalendario;
}): FechaISO[];
