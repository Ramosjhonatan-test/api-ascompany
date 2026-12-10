import {
  Body,
  Controller,
  HttpCode,
  Injectable,
  NotFoundException,
  Post,
  StreamableFile,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Transform } from 'class-transformer';
import { IsDateString, IsString, Matches } from 'class-validator';
import { BitacoraService } from '../bitacora/bitacora.service.js';
import { Publico } from '../comun/decoradores.js';
import { aISO } from '../comun/util.js';
import { PrestamosService } from '../prestamos/prestamos.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ReportesService } from '../reportes/reportes.service.js';

class ConsultaDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @Matches(/^\d{4,12}$/, { message: 'CI inválido' })
  ci: string;

  @IsDateString({ strict: true }) fechaNacimiento: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toUpperCase() : value,
  )
  @IsString()
  @Matches(/^\d{8}-\d{2,}-[A-Z]{1,10}$/, { message: 'N° de crédito inválido' })
  numeroCredito: string;
}

/** Solo préstamos ya desembolsados son visibles para el cliente. */
const ESTADOS_VISIBLES = ['VIGENTE', 'REPROGRAMADO', 'CANCELADO', 'CASTIGADO'];

@Injectable()
export class ConsultaService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly prestamos: PrestamosService,
    private readonly bitacora: BitacoraService,
  ) {}

  /**
   * Verifica los tres datos. Si algo no coincide la respuesta es siempre la misma,
   * sin indicar qué dato falló (no revela si un CI o un crédito existe).
   */
  async verificar(dto: ConsultaDto): Promise<number> {
    const p = await this.prisma.prestamo.findUnique({
      where: { numero: dto.numeroCredito },
      select: {
        id: true,
        estado: true,
        cliente: { select: { ci: true, fechaNacimiento: true, activo: true } },
      },
    });
    const ok =
      p &&
      ESTADOS_VISIBLES.includes(p.estado) &&
      p.cliente.activo &&
      p.cliente.ci === dto.ci &&
      aISO(p.cliente.fechaNacimiento) === dto.fechaNacimiento;
    if (!ok) {
      await this.bitacora.registrar(
        'CONSULTA_CLIENTE_FALLIDA',
        'Prestamo',
        null,
        { numeroCredito: dto.numeroCredito },
      );
      throw new NotFoundException(
        'No encontramos un préstamo con los datos ingresados. Verifique e intente nuevamente.',
      );
    }
    await this.bitacora.registrar('CONSULTA_CLIENTE', 'Prestamo', p.id);
    return p.id;
  }

  /** Datos mínimos para el cliente: nada del garante, del asesor ni de otros préstamos. */
  async consultar(dto: ConsultaDto) {
    const p = await this.prestamos.obtener(await this.verificar(dto));
    const c = p.cliente;
    return {
      cliente: [c.nombres, c.apellidoPaterno, c.apellidoMaterno]
        .filter(Boolean)
        .join(' '),
      numero: p.numero,
      producto: p.producto.nombre,
      monto: p.monto,
      tasaMensual: p.tasaMensual,
      frecuencia: p.frecuencia,
      numeroCuotas: p.numeroCuotas,
      sistema: p.sistema,
      fechaDesembolso: p.fechaDesembolso ? aISO(p.fechaDesembolso) : null,
      estado: p.estado,
      totalPagar: p.totalPagar,
      resumen: p.resumen,
      cuotas: p.cuotas
        .filter((x) => x.estado !== 'REPROGRAMADA')
        .map((x) => ({
          numero: x.numero,
          fechaVencimiento: x.fechaVencimiento,
          capital: x.capital,
          interes: x.interes,
          costoAdicional: x.costoAdicional,
          total: x.total,
          estado: x.estado,
          diasAtraso: x.diasAtraso,
          moraPendiente: x.moraPendiente,
          totalPendiente: x.totalPendiente,
        })),
      pagos: p.pagos
        .filter((x) => !x.anulado)
        .map((x) => ({
          fecha: aISO(x.fecha),
          numeroRecibo: x.numeroRecibo,
          monto: x.montoTotal,
          metodo: x.metodo,
        })),
    };
  }
}

@ApiTags('Consulta de clientes (pública)')
@Controller('consulta')
@Publico()
// Máximo 10 consultas cada 10 minutos por IP: evita probar CIs de forma masiva (OWASP A07)
@Throttle({ default: { limit: 10, ttl: 600_000 } })
export class ConsultaController {
  constructor(
    private readonly consulta: ConsultaService,
    private readonly reportes: ReportesService,
  ) {}

  @Post()
  @HttpCode(200)
  consultar(@Body() dto: ConsultaDto) {
    return this.consulta.consultar(dto);
  }

  @Post('plan-pagos.pdf')
  @HttpCode(200)
  async planPagos(@Body() dto: ConsultaDto) {
    const id = await this.consulta.verificar(dto);
    const pdf = await this.reportes.pdfPlanPagos(id);
    return new StreamableFile(pdf, {
      type: 'application/pdf',
      disposition: 'inline; filename="plan-pagos.pdf"',
    });
  }
}
