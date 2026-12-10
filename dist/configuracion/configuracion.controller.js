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
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, Query, } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { Permisos } from '../comun/decoradores.js';
import { ActualizarProductoDto, CrearFeriadoDto, CrearProductoDto, ParametrosDto, TramosMoraDto, } from './configuracion.dto.js';
import { ConfiguracionService } from './configuracion.service.js';
class FiltroAnioDto {
    anio;
}
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(2000),
    Max(2100),
    __metadata("design:type", Number)
], FiltroAnioDto.prototype, "anio", void 0);
let ConfiguracionController = class ConfiguracionController {
    config;
    constructor(config) {
        this.config = config;
    }
    productos() {
        return this.config.productos();
    }
    crearProducto(dto) {
        return this.config.crearProducto(dto);
    }
    actualizarProducto(id, dto) {
        return this.config.actualizarProducto(id, dto);
    }
    tramos() {
        return this.config.listarTramos();
    }
    reemplazarTramos(dto) {
        return this.config.reemplazarTramos(dto.tramos);
    }
    categorias() {
        return this.config.listarCategorias();
    }
    feriados(f) {
        return this.config.listarFeriados(f.anio);
    }
    crearFeriado(dto) {
        return this.config.crearFeriado(dto);
    }
    eliminarFeriado(id) {
        return this.config.eliminarFeriado(id);
    }
    parametros() {
        return this.config.listarParametros();
    }
    actualizarParametros(dto) {
        return this.config.actualizarParametros(dto.parametros);
    }
};
__decorate([
    Get('productos'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ConfiguracionController.prototype, "productos", null);
__decorate([
    Post('productos'),
    Permisos('parametros.gestionar'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CrearProductoDto]),
    __metadata("design:returntype", void 0)
], ConfiguracionController.prototype, "crearProducto", null);
__decorate([
    Patch('productos/:id'),
    Permisos('parametros.gestionar'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, ActualizarProductoDto]),
    __metadata("design:returntype", void 0)
], ConfiguracionController.prototype, "actualizarProducto", null);
__decorate([
    Get('tramos-mora'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ConfiguracionController.prototype, "tramos", null);
__decorate([
    Put('tramos-mora'),
    Permisos('parametros.gestionar'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [TramosMoraDto]),
    __metadata("design:returntype", void 0)
], ConfiguracionController.prototype, "reemplazarTramos", null);
__decorate([
    Get('categorias-cartera'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ConfiguracionController.prototype, "categorias", null);
__decorate([
    Get('feriados'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FiltroAnioDto]),
    __metadata("design:returntype", void 0)
], ConfiguracionController.prototype, "feriados", null);
__decorate([
    Post('feriados'),
    Permisos('parametros.gestionar'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CrearFeriadoDto]),
    __metadata("design:returntype", void 0)
], ConfiguracionController.prototype, "crearFeriado", null);
__decorate([
    Delete('feriados/:id'),
    Permisos('parametros.gestionar'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ConfiguracionController.prototype, "eliminarFeriado", null);
__decorate([
    Get('parametros'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ConfiguracionController.prototype, "parametros", null);
__decorate([
    Put('parametros'),
    Permisos('parametros.gestionar'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ParametrosDto]),
    __metadata("design:returntype", void 0)
], ConfiguracionController.prototype, "actualizarParametros", null);
ConfiguracionController = __decorate([
    ApiTags('Configuración'),
    ApiBearerAuth(),
    Controller('configuracion'),
    __metadata("design:paramtypes", [ConfiguracionService])
], ConfiguracionController);
export { ConfiguracionController };
//# sourceMappingURL=configuracion.controller.js.map