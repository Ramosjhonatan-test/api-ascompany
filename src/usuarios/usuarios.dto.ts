import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { MENSAJE_PASSWORD, REGEX_PASSWORD } from '../auth/password.js';
import { PaginacionDto } from '../comun/util.js';

export class CrearUsuarioDto {
  @IsString()
  @Matches(/^[a-z0-9._-]{3,40}$/i, {
    message: 'Usuario: 3 a 40 letras, números, punto o guion',
  })
  username: string;

  @IsString()
  @Matches(REGEX_PASSWORD, { message: MENSAJE_PASSWORD })
  password: string;
  @IsString() @MinLength(2) @MaxLength(80) nombres: string;
  @IsString() @MinLength(2) @MaxLength(80) apellidos: string;
  @IsOptional() @IsString() @MaxLength(20) ci?: string;
  @IsOptional() @IsEmail() @MaxLength(120) email?: string;
  @IsOptional() @IsString() @MaxLength(20) telefono?: string;
  @Type(() => Number) @IsInt() rolId: number;
}

export class ActualizarUsuarioDto extends PartialType(CrearUsuarioDto) {}

export class EstadoUsuarioDto {
  @IsBoolean() activo: boolean;
}

export class RestablecerPasswordDto {
  @IsString()
  @Matches(REGEX_PASSWORD, { message: MENSAJE_PASSWORD })
  password: string;
}

export class FiltroUsuariosDto extends PaginacionDto {
  @IsOptional() @Type(() => Number) @IsInt() rolId?: number;
}

export class PermisosRolDto {
  @IsArray() @ArrayUnique() @IsString({ each: true }) permisos: string[];
}
