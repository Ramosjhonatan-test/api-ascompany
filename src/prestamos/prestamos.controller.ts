import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { IsDateString, IsOptional } from 'class-validator';
import { Permisos } from '../comun/decoradores.js';
import {
  AprobarDto,
  CrearPrestamoDto,
  DesembolsarDto,
  FiltroPrestamosDto,
  MotivoDto,
  ReprogramarDto,
  SimularDto,
} from './prestamos.dto.js';
import { PrestamosService } from './prestamos.service.js';

class FechaCorteDto {
  @IsOptional() @IsDateString({ strict: true }) fechaCorte?: string;
}

@ApiTags('Préstamos')
@ApiBearerAuth()
@Controller('prestamos')
export class PrestamosController {
  constructor(private readonly prestamos: PrestamosService) {}

  /** Simulador: plan de pagos sin guardar nada. */
  @Post('simular')
  @HttpCode(200)
  @Permisos('prestamos.ver', 'prestamos.crear')
  simular(@Body() dto: SimularDto) {
    return this.prestamos.simular(dto);
  }

  @Get()
  @Permisos('prestamos.ver')
  listar(@Query() f: FiltroPrestamosDto) {
    return this.prestamos.listar(f);
  }

  @Get(':id')
  @Permisos('prestamos.ver')
  obtener(@Param('id', ParseIntPipe) id: number, @Query() q: FechaCorteDto) {
    return this.prestamos.obtener(id, q.fechaCorte);
  }

  @Post()
  @Permisos('prestamos.crear')
  crear(@Body() dto: CrearPrestamoDto) {
    return this.prestamos.crear(dto);
  }

  @Post(':id/aprobar')
  @HttpCode(200)
  @Permisos('prestamos.aprobar')
  aprobar(@Param('id', ParseIntPipe) id: number, @Body() dto: AprobarDto) {
    return this.prestamos.aprobar(id, dto.observaciones);
  }

  @Post(':id/rechazar')
  @HttpCode(200)
  @Permisos('prestamos.aprobar')
  rechazar(@Param('id', ParseIntPipe) id: number, @Body() dto: MotivoDto) {
    return this.prestamos.rechazar(id, dto.motivo);
  }

  @Post(':id/anular')
  @HttpCode(200)
  @Permisos('prestamos.aprobar')
  anular(@Param('id', ParseIntPipe) id: number, @Body() dto: MotivoDto) {
    return this.prestamos.anular(id, dto.motivo);
  }

  @Post(':id/desembolsar')
  @HttpCode(200)
  @Permisos('prestamos.desembolsar')
  desembolsar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: DesembolsarDto,
  ) {
    return this.prestamos.desembolsar(id, dto);
  }

  @Post(':id/reprogramar')
  @HttpCode(200)
  @Permisos('prestamos.reprogramar')
  reprogramar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReprogramarDto,
  ) {
    return this.prestamos.reprogramar(id, dto);
  }
}
