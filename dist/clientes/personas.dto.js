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
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsDateString, IsEmail, IsIn, IsLatitude, IsLongitude, IsNumber, IsOptional, IsString, Matches, Max, MaxLength, Min, MinLength, } from 'class-validator';
import { PaginacionDto } from '../comun/util.js';
const recortar = ({ value }) => typeof value === 'string' ? value.trim() : value;
const mayus = ({ value }) => typeof value === 'string' ? value.trim().toUpperCase() : value;
export const DEPARTAMENTOS = [
    'LP',
    'OR',
    'PT',
    'CB',
    'CH',
    'TJ',
    'SC',
    'BE',
    'PD',
];
class PersonaDto {
    ci;
    complemento;
    expedido;
    nombres;
    apellidoPaterno;
    apellidoMaterno;
    celular;
    telefono;
    direccion;
    observaciones;
    latitud;
    longitud;
}
__decorate([
    Transform(recortar),
    IsString(),
    Matches(/^\d{4,12}$/, { message: 'CI: solo números (4 a 12 dígitos)' }),
    __metadata("design:type", String)
], PersonaDto.prototype, "ci", void 0);
__decorate([
    IsOptional(),
    Transform(mayus),
    IsString(),
    MaxLength(5),
    __metadata("design:type", String)
], PersonaDto.prototype, "complemento", void 0);
__decorate([
    IsOptional(),
    Transform(mayus),
    IsIn(DEPARTAMENTOS),
    __metadata("design:type", String)
], PersonaDto.prototype, "expedido", void 0);
__decorate([
    Transform(recortar),
    IsString(),
    MinLength(2),
    MaxLength(80),
    __metadata("design:type", String)
], PersonaDto.prototype, "nombres", void 0);
__decorate([
    IsOptional(),
    Transform(recortar),
    IsString(),
    MaxLength(60),
    __metadata("design:type", String)
], PersonaDto.prototype, "apellidoPaterno", void 0);
__decorate([
    IsOptional(),
    Transform(recortar),
    IsString(),
    MaxLength(60),
    __metadata("design:type", String)
], PersonaDto.prototype, "apellidoMaterno", void 0);
__decorate([
    IsOptional(),
    Matches(/^[\d+\s-]{6,20}$/, { message: 'Celular inválido' }),
    __metadata("design:type", String)
], PersonaDto.prototype, "celular", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(20),
    __metadata("design:type", String)
], PersonaDto.prototype, "telefono", void 0);
__decorate([
    IsOptional(),
    Transform(recortar),
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], PersonaDto.prototype, "direccion", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], PersonaDto.prototype, "observaciones", void 0);
__decorate([
    IsOptional(),
    IsLatitude({ message: 'Latitud inválida' }),
    __metadata("design:type", Object)
], PersonaDto.prototype, "latitud", void 0);
__decorate([
    IsOptional(),
    IsLongitude({ message: 'Longitud inválida' }),
    __metadata("design:type", Object)
], PersonaDto.prototype, "longitud", void 0);
export class CrearClienteDto extends PersonaDto {
    fechaNacimiento;
    sexo;
    estadoCivil;
    email;
    zona;
    actividadEconomica;
    direccionNegocio;
    referencia;
    latitudNegocio;
    longitudNegocio;
}
__decorate([
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], CrearClienteDto.prototype, "fechaNacimiento", void 0);
__decorate([
    IsOptional(),
    IsIn(['M', 'F']),
    __metadata("design:type", String)
], CrearClienteDto.prototype, "sexo", void 0);
__decorate([
    IsOptional(),
    IsIn(['SOLTERO', 'CASADO', 'CONVIVIENTE', 'DIVORCIADO', 'VIUDO']),
    __metadata("design:type", String)
], CrearClienteDto.prototype, "estadoCivil", void 0);
__decorate([
    IsOptional(),
    IsEmail(),
    MaxLength(120),
    __metadata("design:type", String)
], CrearClienteDto.prototype, "email", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(80),
    __metadata("design:type", String)
], CrearClienteDto.prototype, "zona", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(120),
    __metadata("design:type", String)
], CrearClienteDto.prototype, "actividadEconomica", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], CrearClienteDto.prototype, "direccionNegocio", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], CrearClienteDto.prototype, "referencia", void 0);
__decorate([
    IsOptional(),
    IsLatitude({ message: 'Latitud inválida' }),
    __metadata("design:type", Object)
], CrearClienteDto.prototype, "latitudNegocio", void 0);
__decorate([
    IsOptional(),
    IsLongitude({ message: 'Longitud inválida' }),
    __metadata("design:type", Object)
], CrearClienteDto.prototype, "longitudNegocio", void 0);
export class ActualizarClienteDto extends PartialType(CrearClienteDto) {
    activo;
}
__decorate([
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ActualizarClienteDto.prototype, "activo", void 0);
export class CrearGaranteDto extends PersonaDto {
    fechaNacimiento;
    ocupacion;
    ingresoMensual;
}
__decorate([
    IsOptional(),
    IsDateString({ strict: true }),
    __metadata("design:type", String)
], CrearGaranteDto.prototype, "fechaNacimiento", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(120),
    __metadata("design:type", String)
], CrearGaranteDto.prototype, "ocupacion", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsNumber({ maxDecimalPlaces: 2 }),
    Min(0),
    __metadata("design:type", Number)
], CrearGaranteDto.prototype, "ingresoMensual", void 0);
export class ActualizarGaranteDto extends PartialType(CrearGaranteDto) {
    activo;
}
__decorate([
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ActualizarGaranteDto.prototype, "activo", void 0);
export class FiltroPersonasDto extends PaginacionDto {
    activo;
}
__decorate([
    IsOptional(),
    Transform(({ value }) => value === 'true' || value === true),
    IsBoolean(),
    __metadata("design:type", Boolean)
], FiltroPersonasDto.prototype, "activo", void 0);
const monto = () => (target, key) => {
    Type(() => Number)(target, key);
    IsNumber({ maxDecimalPlaces: 2 })(target, key);
    Min(0)(target, key);
    Max(99_999_999)(target, key);
};
export class CrearEvaluacionDto {
    ventasMensuales;
    costoVentas;
    gastosOperativos;
    gastosFamiliares;
    otrosIngresos;
    otrasDeudas;
    observaciones;
}
__decorate([
    monto(),
    __metadata("design:type", Number)
], CrearEvaluacionDto.prototype, "ventasMensuales", void 0);
__decorate([
    monto(),
    __metadata("design:type", Number)
], CrearEvaluacionDto.prototype, "costoVentas", void 0);
__decorate([
    monto(),
    __metadata("design:type", Number)
], CrearEvaluacionDto.prototype, "gastosOperativos", void 0);
__decorate([
    monto(),
    __metadata("design:type", Number)
], CrearEvaluacionDto.prototype, "gastosFamiliares", void 0);
__decorate([
    IsOptional(),
    monto(),
    __metadata("design:type", Number)
], CrearEvaluacionDto.prototype, "otrosIngresos", void 0);
__decorate([
    IsOptional(),
    monto(),
    __metadata("design:type", Number)
], CrearEvaluacionDto.prototype, "otrasDeudas", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CrearEvaluacionDto.prototype, "observaciones", void 0);
//# sourceMappingURL=personas.dto.js.map