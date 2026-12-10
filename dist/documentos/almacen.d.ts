export declare const TAMANO_MAXIMO: number;
export declare function detectarFormato(contenido: Buffer): {
    mime: string;
    ext: string;
    es: (b: Buffer) => boolean;
} | null;
export declare function limpiarNombre(nombre: string): string;
export declare class Almacen {
    readonly raiz: string;
    constructor(directorio: string);
    private ruta;
    guardar(carpeta: string, contenido: Buffer, ext: string): Promise<{
        relativa: string;
        sha256: string;
    }>;
    leer(relativa: string): Promise<NonSharedBuffer>;
    eliminar(relativa: string): Promise<void>;
}
