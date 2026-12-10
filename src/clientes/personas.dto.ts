import { PartialType } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEmail,
  IsIn,
  IsLatitude,
  IsLongitude,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { PaginacionDto } from '../comun/util.js';

const recortar = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;
const mayus = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim().toUpperCase() : value;

export const DEPARTAMENTOS = [
  'LP',
  'OR',
  'PT',
  'CB',
  'CH',
  'TJ',
  'SC',
  'BE',
  'PD',
];

/** Datos comunes de una persona (cliente o garante). */
class PersonaDto {
  @Transform(recortar)
  @IsString()
  @Matches(/^\d{4,12}$/, { message: 'CI: solo números (4 a 12 dígitos)' })
  ci: string;

  @IsOptional()
  @Transform(mayus)
  @IsString()
  @MaxLength(5)
  complemento?: string;
  @IsOptional() @Transform(mayus) @IsIn(DEPARTAMENTOS) expedido?: string;
  @Transform(recortar) @IsString() @MinLength(2) @MaxLength(80) nombres: string;
  @IsOptional()
  @Transform(recortar)
  @IsString()
  @MaxLength(60)
  apellidoPaterno?: string;
  @IsOptional()
  @Transform(recortar)
  @IsString()
  @MaxLength(60)
  apellidoMaterno?: string;
  @IsOptional()
  @Matches(/^[\d+\s-]{6,20}$/, { message: 'Celular inválido' })
  celular?: string;
  @IsOptional() @IsString() @MaxLength(20) telefono?: string;
  @IsOptional()
  @Transform(recortar)
  @IsString()
  @MaxLength(255)
  direccion?: string;
  @IsOptional() @IsString() observaciones?: string;
  /** Ubicación del domicilio elegida en el mapa */
  @IsOptional() @IsLatitude({ message: 'Latitud inválida' }) latitud?:
    number | null;
  @IsOptional() @IsLongitude({ message: 'Longitud inválida' }) longitud?:
    number | null;
}

export class CrearClienteDto extends PersonaDto {
  @IsDateString({ strict: true }) fechaNacimiento: string;
  @IsOptional() @IsIn(['M', 'F']) sexo?: string;
  @IsOptional()
  @IsIn(['SOLTERO', 'CASADO', 'CONVIVIENTE', 'DIVORCIADO', 'VIUDO'])
  estadoCivil?: string;
  @IsOptional() @IsEmail() @MaxLength(120) email?: string;
  @IsOptional() @IsString() @MaxLength(80) zona?: string;
  @IsOptional() @IsString() @MaxLength(120) actividadEconomica?: string;
  @IsOptional() @IsString() @MaxLength(255) direccionNegocio?: string;
  @IsOptional() @IsString() @MaxLength(255) referencia?: string;
  /** Ubicación del negocio elegida en el mapa */
  @IsOptional() @IsLatitude({ message: 'Latitud inválida' }) latitudNegocio?:
    number | null;
  @IsOptional()
  @IsLongitude({ message: 'Longitud inválida' })
  longitudNegocio?: number | null;
}

export class ActualizarClienteDto extends PartialType(CrearClienteDto) {
  @IsOptional() @IsBoolean() activo?: boolean;
}

export class CrearGaranteDto extends PersonaDto {
  @IsOptional() @IsDateString({ strict: true }) fechaNacimiento?: string;
  @IsOptional() @IsString() @MaxLength(120) ocupacion?: string;
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  ingresoMensual?: number;
}

export class ActualizarGaranteDto extends PartialType(CrearGaranteDto) {
  @IsOptional() @IsBoolean() activo?: boolean;
}

export class FiltroPersonasDto extends PaginacionDto {
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  activo?: boolean;
}

const monto = () => (target: object, key: string) => {
  Type(() => Number)(target, key);
  IsNumber({ maxDecimalPlaces: 2 })(target, key);
  Min(0)(target, key);
  Max(99_999_999)(target, key);
};

export class CrearEvaluacionDto {
  @monto() ventasMensuales: number;
  @monto() costoVentas: number;
  @monto() gastosOperativos: number;
  @monto() gastosFamiliares: number;
  @IsOptional() @monto() otrosIngresos?: number;
  @IsOptional() @monto() otrasDeudas?: number;
  @IsOptional() @IsString() observaciones?: string;
}
