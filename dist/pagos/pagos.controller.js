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
import { Permisos } from '../comun/decoradores.js';
import { AnularPagoDto, FiltroPagosDto, RegistrarPagoDto, SimularPagoDto, } from './pagos.dto.js';
import { PagosService } from './pagos.service.js';
let PagosController = class PagosController {
    pagos;
    constructor(pagos) {
        this.pagos = pagos;
    }
    listar(f) {
        return this.pagos.listar(f);
    }
    obtener(id) {
        return this.pagos.obtener(id);
    }
    registrar(dto) {
        return this.pagos.registrar(dto);
    }
    anular(id, dto) {
        return this.pagos.anular(id, dto.motivo);
    }
    simular(id, dto) {
        return this.pagos.simular(id, dto.monto, dto.fecha);
    }
};
__decorate([
    Get('pagos'),
    Permisos('pagos.ver'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FiltroPagosDto]),
    __metadata("design:returntype", void 0)
], PagosController.prototype, "listar", null);
__decorate([
    Get('pagos/:id'),
    Permisos('pagos.ver'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PagosController.prototype, "obtener", null);
__decorate([
    Post('pagos'),
    Permisos('pagos.registrar'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RegistrarPagoDto]),
    __metadata("design:returntype", void 0)
], PagosController.prototype, "registrar", null);
__decorate([
    Post('pagos/:id/anular'),
    HttpCode(200),
    Permisos('pagos.anular'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, AnularPagoDto]),
    __metadata("design:returntype", void 0)
], PagosController.prototype, "anular", null);
__decorate([
    Post('prestamos/:id/simular-pago'),
    HttpCode(200),
    Permisos('pagos.registrar', 'pagos.ver'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, SimularPagoDto]),
    __metadata("design:returntype", void 0)
], PagosController.prototype, "simular", null);
PagosController = __decorate([
    ApiTags('Pagos'),
    ApiBearerAuth(),
    Controller(),
    __metadata("design:paramtypes", [PagosService])
], PagosController);
export { PagosController };
//# sourceMappingURL=pagos.controller.js.map