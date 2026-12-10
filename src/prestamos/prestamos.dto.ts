import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsDateString,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { PaginacionDto } from '../comun/util.js';

export const FRECUENCIAS = [
  'DIARIA',
  'SEMANAL',
  'QUINCENAL',
  'MENSUAL',
  'BIMESTRAL',
  'TRIMESTRAL',
  'CUATRIMESTRAL',
  'SEMESTRAL',
  'ANUAL',
] as const;
export const SISTEMAS = ['FRANCES', 'ALEMAN', 'CRECIENTE'] as const;
export const ESTADOS_PRESTAMO = [
  'SOLICITADO',
  'APROBADO',
  'RECHAZADO',
  'VIGENTE',
  'CANCELADO',
  'REPROGRAMADO',
  'CASTIGADO',
  'ANULADO',
] as const;

type Frecuencia = (typeof FRECUENCIAS)[number];
type Sistema = (typeof SISTEMAS)[number];

/** Condiciones financieras de un préstamo (también sirven para el simulador). */
export class CondicionesDto {
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @Max(10_000_000)
  monto: number;
  /** TEM como fracción: 0.03 = 3 % mensual */
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 6 })
  @Min(0)
  @Max(1)
  tasaMensual: number;
  @IsIn(FRECUENCIAS) frecuencia: Frecuencia;
  @Type(() => Number) @IsInt() @Min(1) @Max(520) numeroCuotas: number;
  @IsIn(SISTEMAS) sistema: Sistema;
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 6 })
  @Min(0)
  @Max(1)
  tasaAdicional?: number;
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  costoFijoTotal?: number;
}

export class SimularDto extends CondicionesDto {
  @IsOptional() @IsDateString({ strict: true }) fechaDesembolso?: string;
  @IsOptional() @IsDateString({ strict: true }) fechaPrimeraCuota?: string;
  /** Para advertir si la cuota supera la capacidad de pago */
  @IsOptional() @Type(() => Number) @IsInt() evaluacionId?: number;
}

export class GaranteAsignadoDto {
  @Type(() => Number) @IsInt() garanteId: number;
  @IsOptional() @IsString() @MaxLength(60) relacion?: string;
}

export class CrearPrestamoDto extends CondicionesDto {
  @Type(() => Number) @IsInt() clienteId: number;
  @Type(() => Number) @IsInt() productoId: number;
  @IsOptional() @Type(() => Number) @IsInt() evaluacionId?: number;
  /** Si no se indica, el asesor es el usuario que registra */
  @IsOptional() @Type(() => Number) @IsInt() asesorId?: number;
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(5)
  @ArrayUnique((g: GaranteAsignadoDto) => g.garanteId)
  @ValidateNested({ each: true })
  @Type(() => GaranteAsignadoDto)
  garantes?: GaranteAsignadoDto[];
  @IsOptional() @IsString() @MaxLength(255) destino?: string;
  @IsOptional() @IsString() @MaxLength(1000) observaciones?: string;
}

export class MotivoDto {
  @IsString() @MinLength(5) @MaxLength(500) motivo: string;
}

export class AprobarDto {
  @IsOptional() @IsString() @MaxLength(500) observaciones?: string;
}

export class DesembolsarDto {
  @IsDateString({ strict: true }) fechaDesembolso: string;
  @IsOptional() @IsDateString({ strict: true }) fechaPrimeraCuota?: string;
}

export class ReprogramarDto {
  @Type(() => Number) @IsInt() @Min(1) @Max(520) numeroCuotas: number;
  @IsOptional() @IsIn(FRECUENCIAS) frecuencia?: Frecuencia;
  @IsOptional() @IsIn(SISTEMAS) sistema?: Sistema;
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 6 })
  @Min(0)
  @Max(1)
  tasaMensual?: number;
  @IsOptional() @IsDateString({ strict: true }) fechaPrimeraCuota?: string;
  /** true: el interés, costos y mora pendientes se suman al nuevo capital */
  @IsOptional() @IsBoolean() capitalizarPendientes?: boolean;
  @IsString() @MinLength(5) @MaxLength(500) motivo: string;
}

export class FiltroPrestamosDto extends PaginacionDto {
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.split(',') : value,
  )
  @IsIn(ESTADOS_PRESTAMO, { each: true })
  estado?: (typeof ESTADOS_PRESTAMO)[number][];
  @IsOptional() @Type(() => Number) @IsInt() clienteId?: number;
  @IsOptional() @Type(() => Number) @IsInt() asesorId?: number;
  @IsOptional() @Type(() => Number) @IsInt() productoId?: number;
}
