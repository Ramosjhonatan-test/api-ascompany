import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { Permisos } from '../comun/decoradores.js';
import {
  ActualizarProductoDto,
  CrearFeriadoDto,
  CrearProductoDto,
  ParametrosDto,
  TramosMoraDto,
} from './configuracion.dto.js';
import { ConfiguracionService } from './configuracion.service.js';

class FiltroAnioDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(2000)
  @Max(2100)
  anio?: number;
}

@ApiTags('Configuración')
@ApiBearerAuth()
@Controller('configuracion')
export class ConfiguracionController {
  constructor(private readonly config: ConfiguracionService) {}

  /** Cualquier usuario autenticado puede leer los catálogos (los usa al registrar préstamos). */
  @Get('productos')
  productos() {
    return this.config.productos();
  }

  @Post('productos')
  @Permisos('parametros.gestionar')
  crearProducto(@Body() dto: CrearProductoDto) {
    return this.config.crearProducto(dto);
  }

  @Patch('productos/:id')
  @Permisos('parametros.gestionar')
  actualizarProducto(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ActualizarProductoDto,
  ) {
    return this.config.actualizarProducto(id, dto);
  }

  @Get('tramos-mora')
  tramos() {
    return this.config.listarTramos();
  }

  @Put('tramos-mora')
  @Permisos('parametros.gestionar')
  reemplazarTramos(@Body() dto: TramosMoraDto) {
    return this.config.reemplazarTramos(dto.tramos);
  }

  @Get('categorias-cartera')
  categorias() {
    return this.config.listarCategorias();
  }

  @Get('feriados')
  feriados(@Query() f: FiltroAnioDto) {
    return this.config.listarFeriados(f.anio);
  }

  @Post('feriados')
  @Permisos('parametros.gestionar')
  crearFeriado(@Body() dto: CrearFeriadoDto) {
    return this.config.crearFeriado(dto);
  }

  @Delete('feriados/:id')
  @Permisos('parametros.gestionar')
  eliminarFeriado(@Param('id', ParseIntPipe) id: number) {
    return this.config.eliminarFeriado(id);
  }

  @Get('parametros')
  parametros() {
    return this.config.listarParametros();
  }

  @Put('parametros')
  @Permisos('parametros.gestionar')
  actualizarParametros(@Body() dto: ParametrosDto) {
    return this.config.actualizarParametros(dto.parametros);
  }
}
