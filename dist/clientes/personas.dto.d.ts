import { PaginacionDto } from '../comun/util.js';
export declare const DEPARTAMENTOS: string[];
declare class PersonaDto {
    ci: string;
    complemento?: string;
    expedido?: string;
    nombres: string;
    apellidoPaterno?: string;
    apellidoMaterno?: string;
    celular?: string;
    telefono?: string;
    direccion?: string;
    observaciones?: string;
    latitud?: number | null;
    longitud?: number | null;
}
export declare class CrearClienteDto extends PersonaDto {
    fechaNacimiento: string;
    sexo?: string;
    estadoCivil?: string;
    email?: string;
    zona?: string;
    actividadEconomica?: string;
    direccionNegocio?: string;
    referencia?: string;
    latitudNegocio?: number | null;
    longitudNegocio?: number | null;
}
declare const ActualizarClienteDto_base: import("@nestjs/common").Type<Partial<CrearClienteDto>>;
export declare class ActualizarClienteDto extends ActualizarClienteDto_base {
    activo?: boolean;
}
export declare class CrearGaranteDto extends PersonaDto {
    fechaNacimiento?: string;
    ocupacion?: string;
    ingresoMensual?: number;
}
declare const ActualizarGaranteDto_base: import("@nestjs/common").Type<Partial<CrearGaranteDto>>;
export declare class ActualizarGaranteDto extends ActualizarGaranteDto_base {
    activo?: boolean;
}
export declare class FiltroPersonasDto extends PaginacionDto {
    activo?: boolean;
}
export declare class CrearEvaluacionDto {
    ventasMensuales: number;
    costoVentas: number;
    gastosOperativos: number;
    gastosFamiliares: number;
    otrosIngresos?: number;
    otrasDeudas?: number;
    observaciones?: string;
}
export {};
