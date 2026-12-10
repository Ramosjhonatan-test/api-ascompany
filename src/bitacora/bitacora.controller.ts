import { Controller, Get, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDateString, IsInt, IsOptional, IsString } from 'class-validator';
import { Permisos } from '../comun/decoradores.js';
import { PaginacionDto } from '../comun/util.js';
import { BitacoraService } from './bitacora.service.js';

class FiltroBitacoraDto extends PaginacionDto {
  @IsOptional() @Type(() => Number) @IsInt() usuarioId?: number;
  @IsOptional() @IsString() entidad?: string;
  @IsOptional() @IsString() accion?: string;
  @IsOptional() @IsDateString() desde?: string;
  @IsOptional() @IsDateString() hasta?: string;
}

@ApiTags('Bitácora')
@ApiBearerAuth()
@Controller('bitacora')
export class BitacoraController {
  constructor(private readonly bitacora: BitacoraService) {}

  @Get()
  @Permisos('bitacora.ver')
  listar(@Query() filtro: FiltroBitacoraDto) {
    return this.bitacora.listar(filtro);
  }
}
