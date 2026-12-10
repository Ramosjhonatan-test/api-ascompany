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
import { ArrayMaxSize, ArrayUnique, IsArray, IsBoolean, IsDateString, IsIn, IsInt, IsNumber, IsOptional, IsPositive, IsString, Max, MaxLength, Min, MinLength, ValidateNested, } from 'class-validator';
import { PaginacionDto } from '../comun/util.js';
export const FRECUENCIAS = [
    'DIARIA',
    'SEMANAL',
    'QUINCENAL',
    'MENSUAL',
    'BIMESTRAL',
    'TRIMESTRAL',
    'CUATRIMESTRAL',
    'SEMESTRAL',
    'ANUAL',
];
export const SISTEMAS = ['FRANCES', 'ALEMAN', 'CRECIENTE'];
export const ESTADOS_PRESTAMO = [
    'SOLICITADO',
    'APROBADO',
    'RECHAZADO',
    'VIGENTE',
    'CANCELADO',
    'REPROGRAMADO',
    'CASTIGADO',
    'ANULADO',
];
export class CondicionesDto {
    monto;
    tasaMensual;
    frecuencia;
    numeroCuotas;
    sistema;
    tasaAdicional;
    costoFijoTotal;
}
__decorate([
    Type(() => Number),
    IsNumber({ maxDecimalPlaces: 2 }),
    IsPositive(),
    Max(10_000_000),
    __metadata("design:type", Number)
], CondicionesDto.prototype, "monto", void 0);
__decorate([
    Type(() => Number),
    IsNumber({ maxDecimalPlaces: 6 }),
    Min(0),
    Max(1),
    __metadata("design:type", Number)
], CondicionesDto.prototype, "tasaMensual", void 0);
__decorate([
    IsIn(FRECUENCIAS),
    __metadata("design:type", String)
], CondicionesDto.prototype, "frecuencia", void 0);
__decorate([
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(520),
    __metadata("design:type", Number)
], CondicionesDto.prototype, "numeroCuotas", void 0);
__decorate([
    IsIn(SISTEMAS),
    __metadata("design:type", String)
], CondicionesDto.prototype, "sistema", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsNumber({ maxDecimalPlaces: 6 }),
    Min(0),
    Max(1),
    __metadata("design:type", Number)
], CondicionesDto.prototype, "tasaAdicional", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsNumber({ maxDecimalPlaces: 2 }),
    Min(0),
    __metadata("design:type", Number)
], CondicionesDto.prototype, "costoFijoTotal", void 0);
export class SimularDto extends CondicionesDto {
    fechaDesembolso;
    fechaPrimeraCuota;
    evaluacionId;
}
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], SimularDto.prototype, "fechaDesembolso", void 0);
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], SimularDto.prototype, "fechaPrimeraCuota", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], SimularDto.prototype, "evaluacionId", void 0);
export class GaranteAsignadoDto {
    garanteId;
    relacion;
}
__decorate([
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], GaranteAsignadoDto.prototype, "garanteId", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(60),
    __metadata("design:type", String)
], GaranteAsignadoDto.prototype, "relacion", void 0);
export class CrearPrestamoDto extends CondicionesDto {
    clienteId;
    productoId;
    evaluacionId;
    asesorId;
    garantes;
    destino;
    observaciones;
}
__decorate([
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], CrearPrestamoDto.prototype, "clienteId", void 0);
__decorate([
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], CrearPrestamoDto.prototype, "productoId", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], CrearPrestamoDto.prototype, "evaluacionId", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], CrearPrestamoDto.prototype, "asesorId", void 0);
__decorate([
    IsOptional(),
    IsArray(),
    ArrayMaxSize(5),
    ArrayUnique((g) => g.garanteId),
    ValidateNested({ each: true }),
    Type(() => GaranteAsignadoDto),
    __metadata("design:type", Array)
], CrearPrestamoDto.prototype, "garantes", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], CrearPrestamoDto.prototype, "destino", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(1000),
    __metadata("design:type", String)
], CrearPrestamoDto.prototype, "observaciones", void 0);
export class MotivoDto {
    motivo;
}
__decorate([
    IsString(),
    MinLength(5),
    MaxLength(500),
    __metadata("design:type", String)
], MotivoDto.prototype, "motivo", void 0);
export class AprobarDto {
    observaciones;
}
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(500),
    __metadata("design:type", String)
], AprobarDto.prototype, "observaciones", void 0);
export class DesembolsarDto {
    fechaDesembolso;
    fechaPrimeraCuota;
}
__decorate([
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], DesembolsarDto.prototype, "fechaDesembolso", void 0);
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], DesembolsarDto.prototype, "fechaPrimeraCuota", void 0);
export class ReprogramarDto {
    numeroCuotas;
    frecuencia;
    sistema;
    tasaMensual;
    fechaPrimeraCuota;
    capitalizarPendientes;
    motivo;
}
__decorate([
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(520),
    __metadata("design:type", Number)
], ReprogramarDto.prototype, "numeroCuotas", void 0);
__decorate([
    IsOptional(),
    IsIn(FRECUENCIAS),
    __metadata("design:type", String)
], ReprogramarDto.prototype, "frecuencia", void 0);
__decorate([
    IsOptional(),
    IsIn(SISTEMAS),
    __metadata("design:type", String)
], ReprogramarDto.prototype, "sistema", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsNumber({ maxDecimalPlaces: 6 }),
    Min(0),
    Max(1),
    __metadata("design:type", Number)
], ReprogramarDto.prototype, "tasaMensual", void 0);
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], ReprogramarDto.prototype, "fechaPrimeraCuota", void 0);
__decorate([
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ReprogramarDto.prototype, "capitalizarPendientes", void 0);
__decorate([
    IsString(),
    MinLength(5),
    MaxLength(500),
    __metadata("design:type", String)
], ReprogramarDto.prototype, "motivo", void 0);
export class FiltroPrestamosDto extends PaginacionDto {
    estado;
    clienteId;
    asesorId;
    productoId;
}
__decorate([
    IsOptional(),
    Transform(({ value }) => typeof value === 'string' ? value.split(',') : value),
    IsIn(ESTADOS_PRESTAMO, { each: true }),
    __metadata("design:type", Array)
], FiltroPrestamosDto.prototype, "estado", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], FiltroPrestamosDto.prototype, "clienteId", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], FiltroPrestamosDto.prototype, "asesorId", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], FiltroPrestamosDto.prototype, "productoId", void 0);
//# sourceMappingURL=prestamos.dto.js.map