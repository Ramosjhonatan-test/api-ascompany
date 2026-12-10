var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, HttpCode, Injectable, NotFoundException, Post, StreamableFile, } from '@nestjs/common';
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
    ci;
    fechaNacimiento;
    numeroCredito;
}
__decorate([
    Transform(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    IsString(),
    Matches(/^\d{4,12}$/, { message: 'CI inválido' }),
    __metadata("design:type", String)
], ConsultaDto.prototype, "ci", void 0);
__decorate([
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], ConsultaDto.prototype, "fechaNacimiento", void 0);
__decorate([
    Transform(({ value }) => typeof value === 'string' ? value.trim().toUpperCase() : value),
    IsString(),
    Matches(/^\d{8}-\d{2,}-[A-Z]{1,10}$/, { message: 'N° de crédito inválido' }),
    __metadata("design:type", String)
], ConsultaDto.prototype, "numeroCredito", void 0);
const ESTADOS_VISIBLES = ['VIGENTE', 'REPROGRAMADO', 'CANCELADO', 'CASTIGADO'];
let ConsultaService = class ConsultaService {
    prisma;
    prestamos;
    bitacora;
    constructor(prisma, prestamos, bitacora) {
        this.prisma = prisma;
        this.prestamos = prestamos;
        this.bitacora = bitacora;
    }
    async verificar(dto) {
        const p = await this.prisma.prestamo.findUnique({
            where: { numero: dto.numeroCredito },
            select: {
                id: true,
                estado: true,
                cliente: { select: { ci: true, fechaNacimiento: true, activo: true } },
            },
        });
        const ok = p &&
            ESTADOS_VISIBLES.includes(p.estado) &&
            p.cliente.activo &&
            p.cliente.ci === dto.ci &&
            aISO(p.cliente.fechaNacimiento) === dto.fechaNacimiento;
        if (!ok) {
            await this.bitacora.registrar('CONSULTA_CLIENTE_FALLIDA', 'Prestamo', null, { numeroCredito: dto.numeroCredito });
            throw new NotFoundException('No encontramos un préstamo con los datos ingresados. Verifique e intente nuevamente.');
        }
        await this.bitacora.registrar('CONSULTA_CLIENTE', 'Prestamo', p.id);
        return p.id;
    }
    async consultar(dto) {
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
};
ConsultaService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        PrestamosService,
        BitacoraService])
], ConsultaService);
export { ConsultaService };
let ConsultaController = class ConsultaController {
    consulta;
    reportes;
    constructor(consulta, reportes) {
        this.consulta = consulta;
        this.reportes = reportes;
    }
    consultar(dto) {
        return this.consulta.consultar(dto);
    }
    async planPagos(dto) {
        const id = await this.consulta.verificar(dto);
        const pdf = await this.reportes.pdfPlanPagos(id);
        return new StreamableFile(pdf, {
            type: 'application/pdf',
            disposition: 'inline; filename="plan-pagos.pdf"',
        });
    }
};
__decorate([
    Post(),
    HttpCode(200),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ConsultaDto]),
    __metadata("design:returntype", void 0)
], ConsultaController.prototype, "consultar", null);
__decorate([
    Post('plan-pagos.pdf'),
    HttpCode(200),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ConsultaDto]),
    __metadata("design:returntype", Promise)
], ConsultaController.prototype, "planPagos", null);
ConsultaController = __decorate([
    ApiTags('Consulta de clientes (pública)'),
    Controller('consulta'),
    Publico(),
    Throttle({ default: { limit: 10, ttl: 600_000 } }),
    __metadata("design:paramtypes", [ConsultaService,
        ReportesService])
], ConsultaController);
export { ConsultaController };
//# sourceMappingURL=consulta.controller.js.map