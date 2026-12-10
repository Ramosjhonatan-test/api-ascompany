import type { Content, TableCell } from 'pdfmake/interfaces.js';
export interface Empresa {
    nombre: string;
    nit: string;
    direccion: string;
    telefono: string;
}
export declare const bs: (v: string | number | {
    toString(): string;
}) => string;
export declare const fecha: (iso: string | Date | null | undefined) => string;
export declare const porcentaje: (v: string | number | {
    toString(): string;
}, decimales?: number) => string;
export declare function encabezado(empresa: Empresa, titulo: string, subtitulo?: string): Content;
export declare function datos(pares: [string, string][]): Content;
export declare function tabla(cabecera: string[], filas: TableCell[][], anchos?: (string | number)[], alinearDerechaDesde?: number): Content;
export declare function generarPdf(contenido: Content[], opciones: {
    horizontal?: boolean;
    titulo: string;
}): Promise<Buffer>;
