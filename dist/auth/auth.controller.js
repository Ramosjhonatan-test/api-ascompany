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
import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { PermitirSinCambioPassword, Publico, UsuarioActual, } from '../comun/decoradores.js';
import { AuthService } from './auth.service.js';
import { MENSAJE_PASSWORD, REGEX_PASSWORD } from './password.js';
class LoginDto {
    username;
    password;
}
__decorate([
    IsString(),
    MinLength(1),
    MaxLength(40),
    __metadata("design:type", String)
], LoginDto.prototype, "username", void 0);
__decorate([
    IsString(),
    MinLength(1),
    MaxLength(72),
    __metadata("design:type", String)
], LoginDto.prototype, "password", void 0);
class CambiarPasswordDto {
    actual;
    nueva;
}
__decorate([
    IsString(),
    MaxLength(72),
    __metadata("design:type", String)
], CambiarPasswordDto.prototype, "actual", void 0);
__decorate([
    IsString(),
    Matches(REGEX_PASSWORD, { message: MENSAJE_PASSWORD }),
    __metadata("design:type", String)
], CambiarPasswordDto.prototype, "nueva", void 0);
let AuthController = class AuthController {
    auth;
    constructor(auth) {
        this.auth = auth;
    }
    login(dto) {
        return this.auth.login(dto.username.trim(), dto.password);
    }
    perfil(u) {
        return this.auth.perfil(u.id);
    }
    cambiarPassword(u, dto) {
        return this.auth.cambiarPassword(u.id, dto.actual, dto.nueva);
    }
};
__decorate([
    Post('login'),
    Publico(),
    HttpCode(200),
    Throttle({ default: { limit: 5, ttl: 60_000 } }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LoginDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "login", null);
__decorate([
    Get('perfil'),
    ApiBearerAuth(),
    PermitirSinCambioPassword(),
    __param(0, UsuarioActual()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "perfil", null);
__decorate([
    Post('cambiar-password'),
    ApiBearerAuth(),
    HttpCode(200),
    PermitirSinCambioPassword(),
    Throttle({ default: { limit: 5, ttl: 60_000 } }),
    __param(0, UsuarioActual()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CambiarPasswordDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "cambiarPassword", null);
AuthController = __decorate([
    ApiTags('Autenticación'),
    Controller('auth'),
    __metadata("design:paramtypes", [AuthService])
], AuthController);
export { AuthController };
//# sourceMappingURL=auth.controller.js.map