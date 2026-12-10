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
import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Query, } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Permisos } from '../comun/decoradores.js';
import { ClientesService } from './clientes.service.js';
import { ActualizarClienteDto, ActualizarGaranteDto, CrearClienteDto, CrearEvaluacionDto, CrearGaranteDto, FiltroPersonasDto, } from './personas.dto.js';
let ClientesController = class ClientesController {
    clientes;
    constructor(clientes) {
        this.clientes = clientes;
    }
    listar(f) {
        return this.clientes.listar(f);
    }
    obtener(id) {
        return this.clientes.obtener(id);
    }
    crear(dto) {
        return this.clientes.crear(dto);
    }
    actualizar(id, dto) {
        return this.clientes.actualizar(id, dto);
    }
    evaluar(id, dto) {
        return this.clientes.crearEvaluacion(id, dto);
    }
    listarGarantes(f) {
        return this.clientes.listarGarantes(f);
    }
    obtenerGarante(id) {
        return this.clientes.obtenerGarante(id);
    }
    crearGarante(dto) {
        return this.clientes.crearGarante(dto);
    }
    actualizarGarante(id, dto) {
        return this.clientes.actualizarGarante(id, dto);
    }
};
__decorate([
    Get('clientes'),
    Permisos('clientes.ver'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FiltroPersonasDto]),
    __metadata("design:returntype", void 0)
], ClientesController.prototype, "listar", null);
__decorate([
    Get('clientes/:id'),
    Permisos('clientes.ver'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ClientesController.prototype, "obtener", null);
__decorate([
    Post('clientes'),
    Permisos('clientes.gestionar'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CrearClienteDto]),
    __metadata("design:returntype", void 0)
], ClientesController.prototype, "crear", null);
__decorate([
    Patch('clientes/:id'),
    Permisos('clientes.gestionar'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, ActualizarClienteDto]),
    __metadata("design:returntype", void 0)
], ClientesController.prototype, "actualizar", null);
__decorate([
    Post('clientes/:id/evaluaciones'),
    Permisos('evaluaciones.gestionar'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, CrearEvaluacionDto]),
    __metadata("design:returntype", void 0)
], ClientesController.prototype, "evaluar", null);
__decorate([
    Get('garantes'),
    Permisos('clientes.ver'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FiltroPersonasDto]),
    __metadata("design:returntype", void 0)
], ClientesController.prototype, "listarGarantes", null);
__decorate([
    Get('garantes/:id'),
    Permisos('clientes.ver'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ClientesController.prototype, "obtenerGarante", null);
__decorate([
    Post('garantes'),
    Permisos('clientes.gestionar'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CrearGaranteDto]),
    __metadata("design:returntype", void 0)
], ClientesController.prototype, "crearGarante", null);
__decorate([
    Patch('garantes/:id'),
    Permisos('clientes.gestionar'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, ActualizarGaranteDto]),
    __metadata("design:returntype", void 0)
], ClientesController.prototype, "actualizarGarante", null);
ClientesController = __decorate([
    ApiTags('Clientes y garantes'),
    ApiBearerAuth(),
    Controller(),
    __metadata("design:paramtypes", [ClientesService])
], ClientesController);
export { ClientesController };
//# sourceMappingURL=clientes.controller.js.map