var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable, UnauthorizedException, } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { BitacoraService } from '../bitacora/bitacora.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { hashPassword, verificarPassword } from './password.js';
export const MAX_INTENTOS = 5;
export const MINUTOS_BLOQUEO = 15;
let AuthService = class AuthService {
    prisma;
    jwt;
    bitacora;
    constructor(prisma, jwt, bitacora) {
        this.prisma = prisma;
        this.jwt = jwt;
        this.bitacora = bitacora;
    }
    async login(username, password) {
        const usuario = await this.prisma.usuario.findUnique({
            where: { username: username.toLowerCase() },
            include: { rol: true },
        });
        const correcta = await verificarPassword(password, usuario?.passwordHash);
        const generico = new UnauthorizedException('Usuario o contraseña incorrectos');
        if (!usuario) {
            await this.bitacora.registrar('LOGIN_FALLIDO', 'Usuario', null, {
                username,
            });
            throw generico;
        }
        if (usuario.bloqueadoHasta && usuario.bloqueadoHasta > new Date()) {
            await this.bitacora.registrar('LOGIN_FALLIDO', 'Usuario', usuario.id, { motivo: 'bloqueado' }, undefined, usuario.id);
            throw new UnauthorizedException(`Cuenta bloqueada temporalmente por intentos fallidos. Intente después de ${MINUTOS_BLOQUEO} minutos.`);
        }
        if (!correcta || !usuario.activo || !usuario.rol.activo) {
            const intentos = usuario.intentosFallidos + 1;
            await this.prisma.usuario.update({
                where: { id: usuario.id },
                data: intentos >= MAX_INTENTOS
                    ? {
                        intentosFallidos: 0,
                        bloqueadoHasta: new Date(Date.now() + MINUTOS_BLOQUEO * 60_000),
                    }
                    : { intentosFallidos: intentos },
            });
            await this.bitacora.registrar('LOGIN_FALLIDO', 'Usuario', usuario.id, { motivo: correcta ? 'inactivo' : 'contraseña', intentos }, undefined, usuario.id);
            throw generico;
        }
        await this.prisma.usuario.update({
            where: { id: usuario.id },
            data: {
                intentosFallidos: 0,
                bloqueadoHasta: null,
                ultimoAcceso: new Date(),
            },
        });
        await this.bitacora.registrar('LOGIN', 'Usuario', usuario.id, undefined, undefined, usuario.id);
        return {
            accessToken: await this.jwt.signAsync({ sub: usuario.id }),
            usuario: await this.perfil(usuario.id),
        };
    }
    async perfil(id) {
        const u = await this.prisma.usuario.findUniqueOrThrow({
            where: { id },
            include: {
                rol: { include: { permisos: { include: { permiso: true } } } },
            },
        });
        return {
            id: u.id,
            username: u.username,
            nombreCompleto: `${u.nombres} ${u.apellidos}`,
            email: u.email,
            rol: u.rol.codigo,
            permisos: u.rol.permisos.map((p) => p.permiso.codigo),
            debeCambiarPassword: u.debeCambiarPassword,
        };
    }
    async cambiarPassword(id, actual, nueva) {
        const u = await this.prisma.usuario.findUniqueOrThrow({ where: { id } });
        if (!(await verificarPassword(actual, u.passwordHash))) {
            throw new BadRequestException('La contraseña actual no es correcta');
        }
        if (actual === nueva)
            throw new BadRequestException('La nueva contraseña debe ser distinta de la actual');
        await this.prisma.usuario.update({
            where: { id },
            data: {
                passwordHash: await hashPassword(nueva),
                debeCambiarPassword: false,
            },
        });
        await this.bitacora.registrar('CAMBIAR_PASSWORD', 'Usuario', id);
        return { mensaje: 'Contraseña actualizada' };
    }
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        JwtService,
        BitacoraService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map