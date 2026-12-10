import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Permisos } from '../comun/decoradores.js';
import { ClientesService } from './clientes.service.js';
import {
  ActualizarClienteDto,
  ActualizarGaranteDto,
  CrearClienteDto,
  CrearEvaluacionDto,
  CrearGaranteDto,
  FiltroPersonasDto,
} from './personas.dto.js';

@ApiTags('Clientes y garantes')
@ApiBearerAuth()
@Controller()
export class ClientesController {
  constructor(private readonly clientes: ClientesService) {}

  @Get('clientes')
  @Permisos('clientes.ver')
  listar(@Query() f: FiltroPersonasDto) {
    return this.clientes.listar(f);
  }

  @Get('clientes/:id')
  @Permisos('clientes.ver')
  obtener(@Param('id', ParseIntPipe) id: number) {
    return this.clientes.obtener(id);
  }

  @Post('clientes')
  @Permisos('clientes.gestionar')
  crear(@Body() dto: CrearClienteDto) {
    return this.clientes.crear(dto);
  }

  @Patch('clientes/:id')
  @Permisos('clientes.gestionar')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ActualizarClienteDto,
  ) {
    return this.clientes.actualizar(id, dto);
  }

  @Post('clientes/:id/evaluaciones')
  @Permisos('evaluaciones.gestionar')
  evaluar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CrearEvaluacionDto,
  ) {
    return this.clientes.crearEvaluacion(id, dto);
  }

  @Get('garantes')
  @Permisos('clientes.ver')
  listarGarantes(@Query() f: FiltroPersonasDto) {
    return this.clientes.listarGarantes(f);
  }

  @Get('garantes/:id')
  @Permisos('clientes.ver')
  obtenerGarante(@Param('id', ParseIntPipe) id: number) {
    return this.clientes.obtenerGarante(id);
  }

  @Post('garantes')
  @Permisos('clientes.gestionar')
  crearGarante(@Body() dto: CrearGaranteDto) {
    return this.clientes.crearGarante(dto);
  }

  @Patch('garantes/:id')
  @Permisos('clientes.gestionar')
  actualizarGarante(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ActualizarGaranteDto,
  ) {
    return this.clientes.actualizarGarante(id, dto);
  }
}
