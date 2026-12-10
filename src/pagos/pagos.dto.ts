import { Transform, Type } from 'class-transformer';
import {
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
  MinLength,
} from 'class-validator';
import { PaginacionDto } from '../comun/util.js';

export const METODOS_PAGO = [
  'EFECTIVO',
  'TRANSFERENCIA',
  'QR',
  'DEPOSITO',
] as const;

export class RegistrarPagoDto {
  @Type(() => Number) @IsInt() prestamoId: number;
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @Max(10_000_000)
  monto: number;
  /** Por defecto, hoy. No puede ser futura. */
  @IsOptional() @IsDateString({ strict: true }) fecha?: string;
  @IsOptional() @IsIn(METODOS_PAGO) metodo?: (typeof METODOS_PAGO)[number];
  @IsOptional() @IsString() @MaxLength(80) referencia?: string;
  @IsOptional() @IsString() @MaxLength(500) observaciones?: string;
}

export class AnularPagoDto {
  @IsString() @MinLength(5) @MaxLength(255) motivo: string;
}

export class FiltroPagosDto extends PaginacionDto {
  @IsOptional() @Type(() => Number) @IsInt() prestamoId?: number;
  @IsOptional() @IsDateString({ strict: true }) desde?: string;
  @IsOptional() @IsDateString({ strict: true }) hasta?: string;
  @IsOptional() @IsIn(METODOS_PAGO) metodo?: (typeof METODOS_PAGO)[number];
  @IsOptional() @Type(() => Number) @IsInt() registradoPorId?: number;
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  incluirAnulados?: boolean;
}

export class SimularPagoDto {
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  monto: number;
  @IsOptional() @IsDateString({ strict: true }) fecha?: string;
}
