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
import { ArrayUnique, IsArray, IsBoolean, IsEmail, IsInt, IsOptional, IsString, Matches, MaxLength, MinLength, } from 'class-validator';
import { MENSAJE_PASSWORD, REGEX_PASSWORD } from '../auth/password.js';
import { PaginacionDto } from '../comun/util.js';
export class CrearUsuarioDto {
    username;
    password;
    nombres;
    apellidos;
    ci;
    email;
    telefono;
    rolId;
}
__decorate([
    IsString(),
    Matches(/^[a-z0-9._-]{3,40}$/i, {
        message: 'Usuario: 3 a 40 letras, números, punto o guion',
    }),
    __metadata("design:type", String)
], CrearUsuarioDto.prototype, "username", void 0);
__decorate([
    IsString(),
    Matches(REGEX_PASSWORD, { message: MENSAJE_PASSWORD }),
    __metadata("design:type", String)
], CrearUsuarioDto.prototype, "password", void 0);
__decorate([
    IsString(),
    MinLength(2),
    MaxLength(80),
    __metadata("design:type", String)
], CrearUsuarioDto.prototype, "nombres", void 0);
__decorate([
    IsString(),
    MinLength(2),
    MaxLength(80),
    __metadata("design:type", String)
], CrearUsuarioDto.prototype, "apellidos", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(20),
    __metadata("design:type", String)
], CrearUsuarioDto.prototype, "ci", void 0);
__decorate([
    IsOptional(),
    IsEmail(),
    MaxLength(120),
    __metadata("design:type", String)
], CrearUsuarioDto.prototype, "email", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(20),
    __metadata("design:type", String)
], CrearUsuarioDto.prototype, "telefono", void 0);
__decorate([
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], CrearUsuarioDto.prototype, "rolId", void 0);
export class ActualizarUsuarioDto extends PartialType(CrearUsuarioDto) {
}
export class EstadoUsuarioDto {
    activo;
}
__decorate([
    IsBoolean(),
    __metadata("design:type", Boolean)
], EstadoUsuarioDto.prototype, "activo", void 0);
export class RestablecerPasswordDto {
    password;
}
__decorate([
    IsString(),
    Matches(REGEX_PASSWORD, { message: MENSAJE_PASSWORD }),
    __metadata("design:type", String)
], RestablecerPasswordDto.prototype, "password", void 0);
export class FiltroUsuariosDto extends PaginacionDto {
    rolId;
}
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], FiltroUsuariosDto.prototype, "rolId", void 0);
export class PermisosRolDto {
    permisos;
}
__decorate([
    IsArray(),
    ArrayUnique(),
    IsString({ each: true }),
    __metadata("design:type", Array)
], PermisosRolDto.prototype, "permisos", void 0);
//# sourceMappingURL=usuarios.dto.js.map