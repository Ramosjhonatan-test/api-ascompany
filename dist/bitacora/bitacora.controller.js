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
import { Controller, Get, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDateString, IsInt, IsOptional, IsString } from 'class-validator';
import { Permisos } from '../comun/decoradores.js';
import { PaginacionDto } from '../comun/util.js';
import { BitacoraService } from './bitacora.service.js';
class FiltroBitacoraDto extends PaginacionDto {
    usuarioId;
    entidad;
    accion;
    desde;
    hasta;
}
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], FiltroBitacoraDto.prototype, "usuarioId", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], FiltroBitacoraDto.prototype, "entidad", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], FiltroBitacoraDto.prototype, "accion", void 0);
__decorate([
    IsOptional(),
    IsDateString(),
    __metadata("design:type", String)
], FiltroBitacoraDto.prototype, "desde", void 0);
__decorate([
    IsOptional(),
    IsDateString(),
    __metadata("design:type", String)
], FiltroBitacoraDto.prototype, "hasta", void 0);
let BitacoraController = class BitacoraController {
    bitacora;
    constructor(bitacora) {
        this.bitacora = bitacora;
    }
    listar(filtro) {
        return this.bitacora.listar(filtro);
    }
};
__decorate([
    Get(),
    Permisos('bitacora.ver'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FiltroBitacoraDto]),
    __metadata("design:returntype", void 0)
], BitacoraController.prototype, "listar", null);
BitacoraController = __decorate([
    ApiTags('Bitácora'),
    ApiBearerAuth(),
    Controller('bitacora'),
    __metadata("design:paramtypes", [BitacoraService])
], BitacoraController);
export { BitacoraController };
//# sourceMappingURL=bitacora.controller.js.map