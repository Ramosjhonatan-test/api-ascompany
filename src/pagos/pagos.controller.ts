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
import { Permisos } from '../comun/decoradores.js';
import {
  AnularPagoDto,
  FiltroPagosDto,
  RegistrarPagoDto,
  SimularPagoDto,
} from './pagos.dto.js';
import { PagosService } from './pagos.service.js';

@ApiTags('Pagos')
@ApiBearerAuth()
@Controller()
export class PagosController {
  constructor(private readonly pagos: PagosService) {}

  @Get('pagos')
  @Permisos('pagos.ver')
  listar(@Query() f: FiltroPagosDto) {
    return this.pagos.listar(f);
  }

  @Get('pagos/:id')
  @Permisos('pagos.ver')
  obtener(@Param('id', ParseIntPipe) id: number) {
    return this.pagos.obtener(id);
  }

  @Post('pagos')
  @Permisos('pagos.registrar')
  registrar(@Body() dto: RegistrarPagoDto) {
    return this.pagos.registrar(dto);
  }

  @Post('pagos/:id/anular')
  @HttpCode(200)
  @Permisos('pagos.anular')
  anular(@Param('id', ParseIntPipe) id: number, @Body() dto: AnularPagoDto) {
    return this.pagos.anular(id, dto.motivo);
  }

  /** Vista previa del reparto de un pago entre las cuotas. */
  @Post('prestamos/:id/simular-pago')
  @HttpCode(200)
  @Permisos('pagos.registrar', 'pagos.ver')
  simular(@Param('id', ParseIntPipe) id: number, @Body() dto: SimularPagoDto) {
    return this.pagos.simular(id, dto.monto, dto.fecha);
  }
}
