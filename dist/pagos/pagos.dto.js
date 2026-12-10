var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsDateString, IsIn, IsInt, IsNumber, IsOptional, IsPositive, IsString, Max, MaxLength, MinLength, } from 'class-validator';
import { PaginacionDto } from '../comun/util.js';
export const METODOS_PAGO = [
    'EFECTIVO',
    'TRANSFERENCIA',
    'QR',
    'DEPOSITO',
];
export class RegistrarPagoDto {
    prestamoId;
    monto;
    fecha;
    metodo;
    referencia;
    observaciones;
}
__decorate([
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], RegistrarPagoDto.prototype, "prestamoId", void 0);
__decorate([
    Type(() => Number),
    IsNumber({ maxDecimalPlaces: 2 }),
    IsPositive(),
    Max(10_000_000),
    __metadata("design:type", Number)
], RegistrarPagoDto.prototype, "monto", void 0);
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], RegistrarPagoDto.prototype, "fecha", void 0);
__decorate([
    IsOptional(),
    IsIn(METODOS_PAGO),
    __metadata("design:type", Object)
], RegistrarPagoDto.prototype, "metodo", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(80),
    __metadata("design:type", String)
], RegistrarPagoDto.prototype, "referencia", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(500),
    __metadata("design:type", String)
], RegistrarPagoDto.prototype, "observaciones", void 0);
export class AnularPagoDto {
    motivo;
}
__decorate([
    IsString(),
    MinLength(5),
    MaxLength(255),
    __metadata("design:type", String)
], AnularPagoDto.prototype, "motivo", void 0);
export class FiltroPagosDto extends PaginacionDto {
    prestamoId;
    desde;
    hasta;
    metodo;
    registradoPorId;
    incluirAnulados;
}
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], FiltroPagosDto.prototype, "prestamoId", void 0);
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], FiltroPagosDto.prototype, "desde", void 0);
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], FiltroPagosDto.prototype, "hasta", void 0);
__decorate([
    IsOptional(),
    IsIn(METODOS_PAGO),
    __metadata("design:type", Object)
], FiltroPagosDto.prototype, "metodo", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], FiltroPagosDto.prototype, "registradoPorId", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => value === 'true' || value === true),
    IsBoolean(),
    __metadata("design:type", Boolean)
], FiltroPagosDto.prototype, "incluirAnulados", void 0);
export class SimularPagoDto {
    monto;
    fecha;
}
__decorate([
    Type(() => Number),
    IsNumber({ maxDecimalPlaces: 2 }),
    IsPositive(),
    __metadata("design:type", Number)
], SimularPagoDto.prototype, "monto", void 0);
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], SimularPagoDto.prototype, "fecha", void 0);
//# sourceMappingURL=pagos.dto.js.map