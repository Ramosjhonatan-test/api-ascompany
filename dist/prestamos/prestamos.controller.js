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
import { Body, Controller, Get, HttpCode, Param, ParseIntPipe, Post, Query, } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { IsDateString, IsOptional } from 'class-validator';
import { Permisos } from '../comun/decoradores.js';
import { AprobarDto, CrearPrestamoDto, DesembolsarDto, FiltroPrestamosDto, MotivoDto, ReprogramarDto, SimularDto, } from './prestamos.dto.js';
import { PrestamosService } from './prestamos.service.js';
class FechaCorteDto {
    fechaCorte;
}
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], FechaCorteDto.prototype, "fechaCorte", void 0);
let PrestamosController = class PrestamosController {
    prestamos;
    constructor(prestamos) {
        this.prestamos = prestamos;
    }
    simular(dto) {
        return this.prestamos.simular(dto);
    }
    listar(f) {
        return this.prestamos.listar(f);
    }
    obtener(id, q) {
        return this.prestamos.obtener(id, q.fechaCorte);
    }
    crear(dto) {
        return this.prestamos.crear(dto);
    }
    aprobar(id, dto) {
        return this.prestamos.aprobar(id, dto.observaciones);
    }
    rechazar(id, dto) {
        return this.prestamos.rechazar(id, dto.motivo);
    }
    anular(id, dto) {
        return this.prestamos.anular(id, dto.motivo);
    }
    desembolsar(id, dto) {
        return this.prestamos.desembolsar(id, dto);
    }
    reprogramar(id, dto) {
        return this.prestamos.reprogramar(id, dto);
    }
};
__decorate([
    Post('simular'),
    HttpCode(200),
    Permisos('prestamos.ver', 'prestamos.crear'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SimularDto]),
    __metadata("design:returntype", void 0)
], PrestamosController.prototype, "simular", null);
__decorate([
    Get(),
    Permisos('prestamos.ver'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FiltroPrestamosDto]),
    __metadata("design:returntype", void 0)
], PrestamosController.prototype, "listar", null);
__decorate([
    Get(':id'),
    Permisos('prestamos.ver'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, FechaCorteDto]),
    __metadata("design:returntype", void 0)
], PrestamosController.prototype, "obtener", null);
__decorate([
    Post(),
    Permisos('prestamos.crear'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CrearPrestamoDto]),
    __metadata("design:returntype", void 0)
], PrestamosController.prototype, "crear", null);
__decorate([
    Post(':id/aprobar'),
    HttpCode(200),
    Permisos('prestamos.aprobar'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, AprobarDto]),
    __metadata("design:returntype", void 0)
], PrestamosController.prototype, "aprobar", null);
__decorate([
    Post(':id/rechazar'),
    HttpCode(200),
    Permisos('prestamos.aprobar'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, MotivoDto]),
    __metadata("design:returntype", void 0)
], PrestamosController.prototype, "rechazar", null);
__decorate([
    Post(':id/anular'),
    HttpCode(200),
    Permisos('prestamos.aprobar'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, MotivoDto]),
    __metadata("design:returntype", void 0)
], PrestamosController.prototype, "anular", null);
__decorate([
    Post(':id/desembolsar'),
    HttpCode(200),
    Permisos('prestamos.desembolsar'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, DesembolsarDto]),
    __metadata("design:returntype", void 0)
], PrestamosController.prototype, "desembolsar", null);
__decorate([
    Post(':id/reprogramar'),
    HttpCode(200),
    Permisos('prestamos.reprogramar'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, ReprogramarDto]),
    __metadata("design:returntype", void 0)
], PrestamosController.prototype, "reprogramar", null);
PrestamosController = __decorate([
    ApiTags('Préstamos'),
    ApiBearerAuth(),
    Controller('prestamos'),
    __metadata("design:paramtypes", [PrestamosService])
], PrestamosController);
export { PrestamosController };
//# sourceMappingURL=prestamos.controller.js.map