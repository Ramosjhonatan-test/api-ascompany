import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsDateString,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';

export class CrearProductoDto {
  @IsString()
  @Matches(/^[A-Z]{2,10}$/, { message: 'Código: 2 a 10 letras mayúsculas' })
  codigo: string;
  @IsString() @MinLength(3) @MaxLength(80) nombre: string;
  @IsOptional() @IsString() @MaxLength(255) descripcion?: string;
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  montoMinimo?: number;
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  montoMaximo?: number;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) plazoMinimo?: number;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) plazoMaximo?: number;
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 6 })
  @Min(0)
  @Max(1)
  tasaMensualDefecto?: number;
  @IsOptional() @IsIn(['FRANCES', 'ALEMAN', 'CRECIENTE']) sistemaDefecto?:
    'FRANCES' | 'ALEMAN' | 'CRECIENTE';
}

export class ActualizarProductoDto extends PartialType(CrearProductoDto) {
  @IsOptional() @IsBoolean() activo?: boolean;
}

export class TramoMoraDto {
  @Type(() => Number) @IsInt() @Min(1) diasDesde: number;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) diasHasta?: number | null;
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 6 })
  @Min(0)
  @Max(5)
  tasaAnual: number;
}

export class TramosMoraDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => TramoMoraDto)
  tramos: TramoMoraDto[];
}

export class CrearFeriadoDto {
  @IsDateString({ strict: true }) fecha: string;
  @IsString() @MinLength(3) @MaxLength(120) descripcion: string;
}

export class ParametroDto {
  @IsString() @MaxLength(60) clave: string;
  @IsString() @MaxLength(255) valor: string;
}

export class ParametrosDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ParametroDto)
  parametros: ParametroDto[];
}
