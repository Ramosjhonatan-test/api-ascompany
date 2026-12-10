import type { FechaISO } from '../calculos/index.js';
export declare const ZONA_HORARIA = "America/La_Paz";
export declare function hoyISO(): FechaISO;
export declare function aISO(d: Date): FechaISO;
export declare function aFecha(f: FechaISO): Date;
export declare function negocio<T>(fn: () => T): T;
export declare class PaginacionDto {
    pagina: number;
    porPagina: number;
    buscar?: string;
}
export declare const paginar: (p: PaginacionDto) => {
    skip: number;
    take: number;
};
export declare const resultadoPaginado: <T>(datos: T[], total: number, p: PaginacionDto) => {
    datos: T[];
    total: number;
    pagina: number;
    porPagina: number;
    paginas: number;
};
