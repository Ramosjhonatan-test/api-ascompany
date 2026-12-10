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
import { BadRequestException, Controller, Get, Param, ParseIntPipe, Query, StreamableFile, } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { IsDateString, IsOptional } from 'class-validator';
import { diferenciaDias } from '../calculos/index.js';
import { Permisos } from '../comun/decoradores.js';
import { hoyISO } from '../comun/util.js';
import { ReportesService } from './reportes.service.js';
const PDF = 'application/pdf';
const XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const archivo = (buffer, tipo, nombre) => new StreamableFile(buffer, {
    type: tipo,
    disposition: `inline; filename="${nombre}"`,
    length: buffer.length,
});
class RangoDto {
    desde;
    hasta;
}
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], RangoDto.prototype, "desde", void 0);
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], RangoDto.prototype, "hasta", void 0);
class FechaCorteDto {
    fechaCorte;
}
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], FechaCorteDto.prototype, "fechaCorte", void 0);
let ReportesController = class ReportesController {
    reportes;
    constructor(reportes) {
        this.reportes = reportes;
    }
    dashboard() {
        return this.reportes.dashboard();
    }
    async planPagos(id) {
        return archivo(await this.reportes.pdfPlanPagos(id), PDF, `plan-pagos-${id}.pdf`);
    }
    async estadoCuenta(id, q) {
        return archivo(await this.reportes.pdfEstadoCuenta(id, q.fechaCorte), PDF, `estado-cuenta-${id}.pdf`);
    }
    async recibo(id) {
        return archivo(await this.reportes.pdfRecibo(id), PDF, `recibo-${id}.pdf`);
    }
    async carteraPdf() {
        return archivo(await this.reportes.pdfCartera(false), PDF, 'cartera.pdf');
    }
    async moraPdf() {
        return archivo(await this.reportes.pdfCartera(true), PDF, 'cartera-mora.pdf');
    }
    async carteraXlsx() {
        return archivo(await this.reportes.excelCartera(false), XLSX, `cartera-${hoyISO()}.xlsx`);
    }
    async moraXlsx() {
        return archivo(await this.reportes.excelCartera(true), XLSX, `cartera-mora-${hoyISO()}.xlsx`);
    }
    async pagosXlsx(q) {
        const hasta = q.hasta ?? hoyISO();
        const desde = q.desde ?? `${hasta.slice(0, 8)}01`;
        if (diferenciaDias(desde, hasta) < 0)
            throw new BadRequestException('El rango de fechas es inválido');
        return archivo(await this.reportes.excelPagos(desde, hasta), XLSX, `pagos-${desde}-a-${hasta}.xlsx`);
    }
    async prestamosXlsx(q) {
        return archivo(await this.reportes.excelPrestamos(q.desde, q.hasta), XLSX, `prestamos-${hoyISO()}.xlsx`);
    }
};
__decorate([
    Get('dashboard'),
    Permisos('reportes.ver'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportesController.prototype, "dashboard", null);
__decorate([
    Get('prestamos/:id/plan-pagos.pdf'),
    Permisos('prestamos.ver'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ReportesController.prototype, "planPagos", null);
__decorate([
    Get('prestamos/:id/estado-cuenta.pdf'),
    Permisos('prestamos.ver'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, FechaCorteDto]),
    __metadata("design:returntype", Promise)
], ReportesController.prototype, "estadoCuenta", null);
__decorate([
    Get('pagos/:id/recibo.pdf'),
    Permisos('pagos.ver'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ReportesController.prototype, "recibo", null);
__decorate([
    Get('cartera.pdf'),
    Permisos('reportes.ver'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ReportesController.prototype, "carteraPdf", null);
__decorate([
    Get('mora.pdf'),
    Permisos('reportes.ver', 'cobranza.ver'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ReportesController.prototype, "moraPdf", null);
__decorate([
    Get('cartera.xlsx'),
    Permisos('reportes.ver'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ReportesController.prototype, "carteraXlsx", null);
__decorate([
    Get('mora.xlsx'),
    Permisos('reportes.ver', 'cobranza.ver'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ReportesController.prototype, "moraXlsx", null);
__decorate([
    Get('pagos.xlsx'),
    Permisos('reportes.ver'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RangoDto]),
    __metadata("design:returntype", Promise)
], ReportesController.prototype, "pagosXlsx", null);
__decorate([
    Get('prestamos.xlsx'),
    Permisos('reportes.ver'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RangoDto]),
    __metadata("design:returntype", Promise)
], ReportesController.prototype, "prestamosXlsx", null);
ReportesController = __decorate([
    ApiTags('Reportes'),
    ApiBearerAuth(),
    Controller('reportes'),
    __metadata("design:paramtypes", [ReportesService])
], ReportesController);
export { ReportesController };
//# sourceMappingURL=reportes.controller.js.map