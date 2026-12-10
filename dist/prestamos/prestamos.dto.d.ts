import { PaginacionDto } from '../comun/util.js';
export declare const FRECUENCIAS: readonly ["DIARIA", "SEMANAL", "QUINCENAL", "MENSUAL", "BIMESTRAL", "TRIMESTRAL", "CUATRIMESTRAL", "SEMESTRAL", "ANUAL"];
export declare const SISTEMAS: readonly ["FRANCES", "ALEMAN", "CRECIENTE"];
export declare const ESTADOS_PRESTAMO: readonly ["SOLICITADO", "APROBADO", "RECHAZADO", "VIGENTE", "CANCELADO", "REPROGRAMADO", "CASTIGADO", "ANULADO"];
type Frecuencia = (typeof FRECUENCIAS)[number];
type Sistema = (typeof SISTEMAS)[number];
export declare class CondicionesDto {
    monto: number;
    tasaMensual: number;
    frecuencia: Frecuencia;
    numeroCuotas: number;
    sistema: Sistema;
    tasaAdicional?: number;
    costoFijoTotal?: number;
}
export declare class SimularDto extends CondicionesDto {
    fechaDesembolso?: string;
    fechaPrimeraCuota?: string;
    evaluacionId?: number;
}
export declare class GaranteAsignadoDto {
    garanteId: number;
    relacion?: string;
}
export declare class CrearPrestamoDto extends CondicionesDto {
    clienteId: number;
    productoId: number;
    evaluacionId?: number;
    asesorId?: number;
    garantes?: GaranteAsignadoDto[];
    destino?: string;
    observaciones?: string;
}
export declare class MotivoDto {
    motivo: string;
}
export declare class AprobarDto {
    observaciones?: string;
}
export declare class DesembolsarDto {
    fechaDesembolso: string;
    fechaPrimeraCuota?: string;
}
export declare class ReprogramarDto {
    numeroCuotas: number;
    frecuencia?: Frecuencia;
    sistema?: Sistema;
    tasaMensual?: number;
    fechaPrimeraCuota?: string;
    capitalizarPendientes?: boolean;
    motivo: string;
}
export declare class FiltroPrestamosDto extends PaginacionDto {
    estado?: (typeof ESTADOS_PRESTAMO)[number][];
    clienteId?: number;
    asesorId?: number;
    productoId?: number;
}
export {};
