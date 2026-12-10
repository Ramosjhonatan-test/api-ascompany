export declare class CrearProductoDto {
    codigo: string;
    nombre: string;
    descripcion?: string;
    montoMinimo?: number;
    montoMaximo?: number;
    plazoMinimo?: number;
    plazoMaximo?: number;
    tasaMensualDefecto?: number;
    sistemaDefecto?: 'FRANCES' | 'ALEMAN' | 'CRECIENTE';
}
declare const ActualizarProductoDto_base: import("@nestjs/common").Type<Partial<CrearProductoDto>>;
export declare class ActualizarProductoDto extends ActualizarProductoDto_base {
    activo?: boolean;
}
export declare class TramoMoraDto {
    diasDesde: number;
    diasHasta?: number | null;
    tasaAnual: number;
}
export declare class TramosMoraDto {
    tramos: TramoMoraDto[];
}
export declare class CrearFeriadoDto {
    fecha: string;
    descripcion: string;
}
export declare class ParametroDto {
    clave: string;
    valor: string;
}
export declare class ParametrosDto {
    parametros: ParametroDto[];
}
export {};
