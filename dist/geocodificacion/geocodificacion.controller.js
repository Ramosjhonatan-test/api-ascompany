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
import { Throttle } from '@nestjs/throttler';
import { Transform, Type } from 'class-transformer';
import { IsLatitude, IsLongitude, IsString, MaxLength, MinLength, } from 'class-validator';
import { Permisos } from '../comun/decoradores.js';
import { GeocodificacionService } from './geocodificacion.service.js';
class PuntoDto {
    lat;
    lng;
}
__decorate([
    Type(() => Number),
    IsLatitude({ message: 'Latitud inválida' }),
    __metadata("design:type", Number)
], PuntoDto.prototype, "lat", void 0);
__decorate([
    Type(() => Number),
    IsLongitude({ message: 'Longitud inválida' }),
    __metadata("design:type", Number)
], PuntoDto.prototype, "lng", void 0);
class BusquedaDto {
    q;
}
__decorate([
    Transform(({ value }) => typeof value === 'string' ? value.trim() : value),
    IsString(),
    MinLength(3, { message: 'Escriba al menos 3 letras' }),
    MaxLength(120),
    __metadata("design:type", String)
], BusquedaDto.prototype, "q", void 0);
let GeocodificacionController = class GeocodificacionController {
    geo;
    constructor(geo) {
        this.geo = geo;
    }
    inversa(p) {
        return this.geo.inversa(p.lat, p.lng);
    }
    buscar(b) {
        return this.geo.buscar(b.q);
    }
};
__decorate([
    Get('inversa'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PuntoDto]),
    __metadata("design:returntype", void 0)
], GeocodificacionController.prototype, "inversa", null);
__decorate([
    Get('buscar'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BusquedaDto]),
    __metadata("design:returntype", void 0)
], GeocodificacionController.prototype, "buscar", null);
GeocodificacionController = __decorate([
    ApiTags('Direcciones (mapa)'),
    ApiBearerAuth(),
    Controller('geocodificacion'),
    Permisos('clientes.gestionar'),
    Throttle({ default: { ttl: 60_000, limit: 40 } }),
    __metadata("design:paramtypes", [GeocodificacionService])
], GeocodificacionController);
export { GeocodificacionController };
//# sourceMappingURL=geocodificacion.controller.js.map