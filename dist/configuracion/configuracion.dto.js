var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsBoolean, IsDateString, IsIn, IsInt, IsNumber, IsOptional, IsString, Matches, Max, MaxLength, Min, MinLength, ValidateNested, } from 'class-validator';
export class CrearProductoDto {
    codigo;
    nombre;
    descripcion;
    montoMinimo;
    montoMaximo;
    plazoMinimo;
    plazoMaximo;
    tasaMensualDefecto;
    sistemaDefecto;
}
__decorate([
    IsString(),
    Matches(/^[A-Z]{2,10}$/, { message: 'Código: 2 a 10 letras mayúsculas' }),
    __metadata("design:type", String)
], CrearProductoDto.prototype, "codigo", void 0);
__decorate([
    IsString(),
    MinLength(3),
    MaxLength(80),
    __metadata("design:type", String)
], CrearProductoDto.prototype, "nombre", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], CrearProductoDto.prototype, "descripcion", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsNumber({ maxDecimalPlaces: 2 }),
    Min(0),
    __metadata("design:type", Number)
], CrearProductoDto.prototype, "montoMinimo", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsNumber({ maxDecimalPlaces: 2 }),
    Min(0),
    __metadata("design:type", Number)
], CrearProductoDto.prototype, "montoMaximo", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], CrearProductoDto.prototype, "plazoMinimo", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], CrearProductoDto.prototype, "plazoMaximo", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsNumber({ maxDecimalPlaces: 6 }),
    Min(0),
    Max(1),
    __metadata("design:type", Number)
], CrearProductoDto.prototype, "tasaMensualDefecto", void 0);
__decorate([
    IsOptional(),
    IsIn(['FRANCES', 'ALEMAN', 'CRECIENTE']),
    __metadata("design:type", String)
], CrearProductoDto.prototype, "sistemaDefecto", void 0);
export class ActualizarProductoDto extends PartialType(CrearProductoDto) {
    activo;
}
__decorate([
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ActualizarProductoDto.prototype, "activo", void 0);
export class TramoMoraDto {
    diasDesde;
    diasHasta;
    tasaAnual;
}
__decorate([
    Type(() => Number),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], TramoMoraDto.prototype, "diasDesde", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    __metadata("design:type", Object)
], TramoMoraDto.prototype, "diasHasta", void 0);
__decorate([
    Type(() => Number),
    IsNumber({ maxDecimalPlaces: 6 }),
    Min(0),
    Max(5),
    __metadata("design:type", Number)
], TramoMoraDto.prototype, "tasaAnual", void 0);
export class TramosMoraDto {
    tramos;
}
__decorate([
    IsArray(),
    ArrayMinSize(1),
    ValidateNested({ each: true }),
    Type(() => TramoMoraDto),
    __metadata("design:type", Array)
], TramosMoraDto.prototype, "tramos", void 0);
export class CrearFeriadoDto {
    fecha;
    descripcion;
}
__decorate([
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], CrearFeriadoDto.prototype, "fecha", void 0);
__decorate([
    IsString(),
    MinLength(3),
    MaxLength(120),
    __metadata("design:type", String)
], CrearFeriadoDto.prototype, "descripcion", void 0);
export class ParametroDto {
    clave;
    valor;
}
__decorate([
    IsString(),
    MaxLength(60),
    __metadata("design:type", String)
], ParametroDto.prototype, "clave", void 0);
__decorate([
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], ParametroDto.prototype, "valor", void 0);
export class ParametrosDto {
    parametros;
}
__decorate([
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => ParametroDto),
    __metadata("design:type", Array)
], ParametrosDto.prototype, "parametros", void 0);
//# sourceMappingURL=configuracion.dto.js.map