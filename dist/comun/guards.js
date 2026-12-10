var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ForbiddenException, Injectable, UnauthorizedException, } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service.js';
import { contexto } from './contexto.js';
import { CLAVE_PERMISOS, CLAVE_PUBLICO, CLAVE_SIN_CAMBIO_PASSWORD, } from './decoradores.js';
let AutenticacionGuard = class AutenticacionGuard {
    reflector;
    jwt;
    prisma;
    constructor(reflector, jwt, prisma) {
        this.reflector = reflector;
        this.jwt = jwt;
        this.prisma = prisma;
    }
    async canActivate(ctx) {
        const destino = [ctx.getHandler(), ctx.getClass()];
        if (this.reflector.getAllAndOverride(CLAVE_PUBLICO, destino))
            return true;
        const req = ctx.switchToHttp().getRequest();
        const [tipo, token] = req.headers.authorization?.split(' ') ?? [];
        if (tipo !== 'Bearer' || !token)
            throw new UnauthorizedException('Debe iniciar sesión');
        let sub;
        try {
            ({ sub } = await this.jwt.verifyAsync(token));
        }
        catch {
            throw new UnauthorizedException('Sesión expirada o inválida');
        }
        const u = await this.prisma.usuario.findUnique({
            where: { id: sub },
            include: {
                rol: { include: { permisos: { include: { permiso: true } } } },
            },
        });
        if (!u || !u.activo || !u.rol.activo)
            throw new UnauthorizedException('Usuario no habilitado');
        const usuario = {
            id: u.id,
            username: u.username,
            nombreCompleto: `${u.nombres} ${u.apellidos}`,
            rol: u.rol.codigo,
            permisos: u.rol.permisos.map((p) => p.permiso.codigo),
            debeCambiarPassword: u.debeCambiarPassword,
        };
        req.usuario = usuario;
        contexto.actual().usuario = usuario;
        return true;
    }
};
AutenticacionGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [Reflector,
        JwtService,
        PrismaService])
], AutenticacionGuard);
export { AutenticacionGuard };
let PermisosGuard = class PermisosGuard {
    reflector;
    constructor(reflector) {
        this.reflector = reflector;
    }
    canActivate(ctx) {
        const destino = [ctx.getHandler(), ctx.getClass()];
        if (this.reflector.getAllAndOverride(CLAVE_PUBLICO, destino))
            return true;
        const usuario = ctx
            .switchToHttp()
            .getRequest().usuario;
        if (!usuario)
            throw new UnauthorizedException();
        if (usuario.debeCambiarPassword &&
            !this.reflector.getAllAndOverride(CLAVE_SIN_CAMBIO_PASSWORD, destino)) {
            throw new ForbiddenException('Debe cambiar su contraseña antes de continuar');
        }
        const requeridos = this.reflector.getAllAndOverride(CLAVE_PERMISOS, destino);
        if (!requeridos?.length)
            return true;
        if (requeridos.some((p) => usuario.permisos.includes(p)))
            return true;
        throw new ForbiddenException('No tiene permiso para esta operación');
    }
};
PermisosGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [Reflector])
], PermisosGuard);
export { PermisosGuard };
//# sourceMappingURL=guards.js.map