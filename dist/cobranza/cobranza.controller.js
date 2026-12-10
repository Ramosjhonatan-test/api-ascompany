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
import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDateString, IsIn, IsInt, IsNumber, IsOptional, IsPositive, IsString, Max, MaxLength, Min, } from 'class-validator';
import { Permisos } from '../comun/decoradores.js';
import { PaginacionDto } from '../comun/util.js';
import { CobranzaService } from './cobranza.service.js';
const TIPOS = [
    'LLAMADA',
    'MENSAJE',
    'VISITA',
    'NOTIFICACION',
    'ACUERDO_PAGO',
    'PROCESO_JUDICIAL',
];
const RESULTADOS = [
    'CONTACTADO',
    'NO_CONTACTADO',
    'PROMESA_PAGO',
    'PAGO_REALIZADO',
    'RENUENTE',
    'OTRO',
];
class FiltroMoraDto {
    categoria;
    asesorId;
    buscar;
    fechaCorte;
}
__decorate([
    IsOptional(),
    IsIn(['VIGENTE', 'VENCIDA', 'EJECUCION', 'CASTIGO']),
    __metadata("design:type", String)
], FiltroMoraDto.prototype, "categoria", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], FiltroMoraDto.prototype, "asesorId", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(100),
    __metadata("design:type", String)
], FiltroMoraDto.prototype, "buscar", void 0);
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], FiltroMoraDto.prototype, "fechaCorte", void 0);
class VencimientosDto {
    dias;
}
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(0),
    Max(90),
    __metadata("design:type", Number)
], VencimientosDto.prototype, "dias", void 0);
class FiltroGestionesDto extends PaginacionDto {
    prestamoId;
    usuarioId;
}
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], FiltroGestionesDto.prototype, "prestamoId", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], FiltroGestionesDto.prototype, "usuarioId", void 0);
class CrearGestionDto {
    prestamoId;
    cuotaId;
    tipo;
    resultado;
    fechaCompromiso;
    montoCompromiso;
    observaciones;
}
__decorate([
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], CrearGestionDto.prototype, "prestamoId", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], CrearGestionDto.prototype, "cuotaId", void 0);
__decorate([
    IsIn(TIPOS),
    __metadata("design:type", Object)
], CrearGestionDto.prototype, "tipo", void 0);
__decorate([
    IsIn(RESULTADOS),
    __metadata("design:type", Object)
], CrearGestionDto.prototype, "resultado", void 0);
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], CrearGestionDto.prototype, "fechaCompromiso", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsNumber({ maxDecimalPlaces: 2 }),
    IsPositive(),
    __metadata("design:type", Number)
], CrearGestionDto.prototype, "montoCompromiso", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(1000),
    __metadata("design:type", String)
], CrearGestionDto.prototype, "observaciones", void 0);
let CobranzaController = class CobranzaController {
    cobranza;
    constructor(cobranza) {
        this.cobranza = cobranza;
    }
    carteraMora(f) {
        return this.cobranza.carteraEnMora(f);
    }
    vencimientos(f) {
        return this.cobranza.vencimientosProximos(f.dias ?? 7);
    }
    gestiones(f) {
        return this.cobranza.listarGestiones(f);
    }
    crearGestion(dto) {
        return this.cobranza.crearGestion(dto);
    }
};
__decorate([
    Get('cartera-mora'),
    Permisos('cobranza.ver'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FiltroMoraDto]),
    __metadata("design:returntype", void 0)
], CobranzaController.prototype, "carteraMora", null);
__decorate([
    Get('vencimientos'),
    Permisos('cobranza.ver'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [VencimientosDto]),
    __metadata("design:returntype", void 0)
], CobranzaController.prototype, "vencimientos", null);
__decorate([
    Get('gestiones'),
    Permisos('cobranza.ver'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FiltroGestionesDto]),
    __metadata("design:returntype", void 0)
], CobranzaController.prototype, "gestiones", null);
__decorate([
    Post('gestiones'),
    Permisos('cobranza.gestionar'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CrearGestionDto]),
    __metadata("design:returntype", void 0)
], CobranzaController.prototype, "crearGestion", null);
CobranzaController = __decorate([
    ApiTags('Cobranza'),
    ApiBearerAuth(),
    Controller('cobranza'),
    __metadata("design:paramtypes", [CobranzaService])
], CobranzaController);
export { CobranzaController };
//# sourceMappingURL=cobranza.controller.js.map