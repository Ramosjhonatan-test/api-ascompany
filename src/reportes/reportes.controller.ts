import {
  BadRequestException,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Query,
  StreamableFile,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { IsDateString, IsOptional } from 'class-validator';
import { diferenciaDias } from '../calculos/index.js';
import { Permisos } from '../comun/decoradores.js';
import { hoyISO } from '../comun/util.js';
import { ReportesService } from './reportes.service.js';

const PDF = 'application/pdf';
const XLSX =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

const archivo = (buffer: Buffer, tipo: string, nombre: string) =>
  new StreamableFile(buffer, {
    type: tipo,
    disposition: `inline; filename="${nombre}"`,
    length: buffer.length,
  });

class RangoDto {
  @IsOptional() @IsDateString({ strict: true }) desde?: string;
  @IsOptional() @IsDateString({ strict: true }) hasta?: string;
}

class FechaCorteDto {
  @IsOptional() @IsDateString({ strict: true }) fechaCorte?: string;
}

@ApiTags('Reportes')
@ApiBearerAuth()
@Controller('reportes')
export class ReportesController {
  constructor(private readonly reportes: ReportesService) {}

  @Get('dashboard')
  @Permisos('reportes.ver')
  dashboard() {
    return this.reportes.dashboard();
  }

  @Get('prestamos/:id/plan-pagos.pdf')
  @Permisos('prestamos.ver')
  async planPagos(@Param('id', ParseIntPipe) id: number) {
    return archivo(
      await this.reportes.pdfPlanPagos(id),
      PDF,
      `plan-pagos-${id}.pdf`,
    );
  }

  @Get('prestamos/:id/estado-cuenta.pdf')
  @Permisos('prestamos.ver')
  async estadoCuenta(
    @Param('id', ParseIntPipe) id: number,
    @Query() q: FechaCorteDto,
  ) {
    return archivo(
      await this.reportes.pdfEstadoCuenta(id, q.fechaCorte),
      PDF,
      `estado-cuenta-${id}.pdf`,
    );
  }

  @Get('pagos/:id/recibo.pdf')
  @Permisos('pagos.ver')
  async recibo(@Param('id', ParseIntPipe) id: number) {
    return archivo(await this.reportes.pdfRecibo(id), PDF, `recibo-${id}.pdf`);
  }

  @Get('cartera.pdf')
  @Permisos('reportes.ver')
  async carteraPdf() {
    return archivo(await this.reportes.pdfCartera(false), PDF, 'cartera.pdf');
  }

  @Get('mora.pdf')
  @Permisos('reportes.ver', 'cobranza.ver')
  async moraPdf() {
    return archivo(
      await this.reportes.pdfCartera(true),
      PDF,
      'cartera-mora.pdf',
    );
  }

  @Get('cartera.xlsx')
  @Permisos('reportes.ver')
  async carteraXlsx() {
    return archivo(
      await this.reportes.excelCartera(false),
      XLSX,
      `cartera-${hoyISO()}.xlsx`,
    );
  }

  @Get('mora.xlsx')
  @Permisos('reportes.ver', 'cobranza.ver')
  async moraXlsx() {
    return archivo(
      await this.reportes.excelCartera(true),
      XLSX,
      `cartera-mora-${hoyISO()}.xlsx`,
    );
  }

  @Get('pagos.xlsx')
  @Permisos('reportes.ver')
  async pagosXlsx(@Query() q: RangoDto) {
    const hasta = q.hasta ?? hoyISO();
    const desde = q.desde ?? `${hasta.slice(0, 8)}01`;
    if (diferenciaDias(desde, hasta) < 0)
      throw new BadRequestException('El rango de fechas es inválido');
    return archivo(
      await this.reportes.excelPagos(desde, hasta),
      XLSX,
      `pagos-${desde}-a-${hasta}.xlsx`,
    );
  }

  @Get('prestamos.xlsx')
  @Permisos('reportes.ver')
  async prestamosXlsx(@Query() q: RangoDto) {
    return archivo(
      await this.reportes.excelPrestamos(q.desde, q.hasta),
      XLSX,
      `prestamos-${hoyISO()}.xlsx`,
    );
  }
}
