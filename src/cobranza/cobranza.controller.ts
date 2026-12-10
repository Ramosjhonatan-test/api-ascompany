import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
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
} from 'class-validator';
import type { CodigoCartera } from '../calculos/index.js';
import { Permisos } from '../comun/decoradores.js';
import { PaginacionDto } from '../comun/util.js';
import { CobranzaService } from './cobranza.service.js';

const TIPOS = [
  'LLAMADA',
  'MENSAJE',
  'VISITA',
  'NOTIFICACION',
  'ACUERDO_PAGO',
  'PROCESO_JUDICIAL',
] as const;
const RESULTADOS = [
  'CONTACTADO',
  'NO_CONTACTADO',
  'PROMESA_PAGO',
  'PAGO_REALIZADO',
  'RENUENTE',
  'OTRO',
] as const;

class FiltroMoraDto {
  @IsOptional()
  @IsIn(['VIGENTE', 'VENCIDA', 'EJECUCION', 'CASTIGO'])
  categoria?: CodigoCartera;
  @IsOptional() @Type(() => Number) @IsInt() asesorId?: number;
  @IsOptional() @IsString() @MaxLength(100) buscar?: string;
  @IsOptional() @IsDateString({ strict: true }) fechaCorte?: string;
}

class VencimientosDto {
  @IsOptional() @Type(() => Number) @IsInt() @Min(0) @Max(90) dias?: number;
}

class FiltroGestionesDto extends PaginacionDto {
  @IsOptional() @Type(() => Number) @IsInt() prestamoId?: number;
  @IsOptional() @Type(() => Number) @IsInt() usuarioId?: number;
}

class CrearGestionDto {
  @Type(() => Number) @IsInt() prestamoId: number;
  @IsOptional() @Type(() => Number) @IsInt() cuotaId?: number;
  @IsIn(TIPOS) tipo: (typeof TIPOS)[number];
  @IsIn(RESULTADOS) resultado: (typeof RESULTADOS)[number];
  @IsOptional() @IsDateString({ strict: true }) fechaCompromiso?: string;
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  montoCompromiso?: number;
  @IsOptional() @IsString() @MaxLength(1000) observaciones?: string;
}

@ApiTags('Cobranza')
@ApiBearerAuth()
@Controller('cobranza')
export class CobranzaController {
  constructor(private readonly cobranza: CobranzaService) {}

  @Get('cartera-mora')
  @Permisos('cobranza.ver')
  carteraMora(@Query() f: FiltroMoraDto) {
    return this.cobranza.carteraEnMora(f);
  }

  @Get('vencimientos')
  @Permisos('cobranza.ver')
  vencimientos(@Query() f: VencimientosDto) {
    return this.cobranza.vencimientosProximos(f.dias ?? 7);
  }

  @Get('gestiones')
  @Permisos('cobranza.ver')
  gestiones(@Query() f: FiltroGestionesDto) {
    return this.cobranza.listarGestiones(f);
  }

  @Post('gestiones')
  @Permisos('cobranza.gestionar')
  crearGestion(@Body() dto: CrearGestionDto) {
    return this.cobranza.crearGestion(dto);
  }
}
