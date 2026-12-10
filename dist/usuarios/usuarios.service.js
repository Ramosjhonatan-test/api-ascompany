var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable, NotFoundException, } from '@nestjs/common';
import { hashPassword } from '../auth/password.js';
import { BitacoraService } from '../bitacora/bitacora.service.js';
import { contexto } from '../comun/contexto.js';
import { paginar, resultadoPaginado } from '../comun/util.js';
import { PrismaService } from '../prisma/prisma.service.js';
const SELECCION = {
    id: true,
    username: true,
    nombres: true,
    apellidos: true,
    ci: true,
    email: true,
    telefono: true,
    activo: true,
    debeCambiarPassword: true,
    ultimoAcceso: true,
    bloqueadoHasta: true,
    creadoEn: true,
    rol: { select: { id: true, codigo: true, nombre: true } },
};
let UsuariosService = class UsuariosService {
    prisma;
    bitacora;
    constructor(prisma, bitacora) {
        this.prisma = prisma;
        this.bitacora = bitacora;
    }
    async listar(f) {
        const where = {
            rolId: f.rolId,
            OR: f.buscar
                ? ['username', 'nombres', 'apellidos', 'ci'].map((campo) => ({
                    [campo]: { contains: f.buscar, mode: 'insensitive' },
                }))
                : undefined,
        };
        const [datos, total] = await this.prisma.$transaction([
            this.prisma.usuario.findMany({
                where,
                select: SELECCION,
                orderBy: { nombres: 'asc' },
                ...paginar(f),
            }),
            this.prisma.usuario.count({ where }),
        ]);
        return resultadoPaginado(datos, total, f);
    }
    asesores() {
        return this.prisma.usuario.findMany({
            where: {
                activo: true,
                rol: { codigo: { in: ['ASESOR_CREDITO', 'JEFE_CREDITOS', 'GERENTE'] } },
            },
            select: {
                id: true,
                nombres: true,
                apellidos: true,
                rol: { select: { codigo: true } },
            },
            orderBy: { nombres: 'asc' },
        });
    }
    async obtener(id) {
        const u = await this.prisma.usuario.findUnique({
            where: { id },
            select: SELECCION,
        });
        if (!u)
            throw new NotFoundException('Usuario no encontrado');
        return u;
    }
    async crear(dto) {
        const { password, ...datos } = dto;
        const u = await this.prisma.usuario.create({
            data: {
                ...datos,
                username: datos.username.toLowerCase(),
                passwordHash: await hashPassword(password),
                debeCambiarPassword: true,
            },
            select: SELECCION,
        });
        await this.bitacora.registrar('CREAR', 'Usuario', u.id, {
            username: u.username,
            rol: u.rol.codigo,
        });
        return u;
    }
    async actualizar(id, dto) {
        const { password, ...datos } = dto;
        if (password)
            throw new BadRequestException('Use "restablecer contraseña" para cambiarla');
        await this.obtener(id);
        if (datos.rolId !== undefined && id === contexto.actual().usuario?.id) {
            throw new BadRequestException('No puede cambiar su propio rol');
        }
        const u = await this.prisma.usuario.update({
            where: { id },
            data: { ...datos, username: datos.username?.toLowerCase() },
            select: SELECCION,
        });
        await this.bitacora.registrar('ACTUALIZAR', 'Usuario', id, datos);
        return u;
    }
    async cambiarEstado(id, activo) {
        if (id === contexto.actual().usuario?.id)
            throw new BadRequestException('No puede desactivarse a sí mismo');
        await this.obtener(id);
        const u = await this.prisma.usuario.update({
            where: { id },
            data: { activo },
            select: SELECCION,
        });
        await this.bitacora.registrar('ACTUALIZAR', 'Usuario', id, { activo });
        return u;
    }
    async restablecerPassword(id, password) {
        await this.obtener(id);
        await this.prisma.usuario.update({
            where: { id },
            data: {
                passwordHash: await hashPassword(password),
                debeCambiarPassword: true,
                intentosFallidos: 0,
                bloqueadoHasta: null,
            },
        });
        await this.bitacora.registrar('ACTUALIZAR', 'Usuario', id, {
            restablecerPassword: true,
        });
        return {
            mensaje: 'Contraseña restablecida; el usuario deberá cambiarla al ingresar',
        };
    }
    roles() {
        return this.prisma.rol
            .findMany({
            orderBy: { id: 'asc' },
            include: {
                permisos: { include: { permiso: true } },
                _count: { select: { usuarios: true } },
            },
        })
            .then((roles) => roles.map(({ permisos, _count, ...r }) => ({
            ...r,
            usuarios: _count.usuarios,
            permisos: permisos.map((p) => p.permiso.codigo),
        })));
    }
    permisos() {
        return this.prisma.permiso.findMany({
            orderBy: [{ modulo: 'asc' }, { codigo: 'asc' }],
        });
    }
    async actualizarPermisosRol(rolId, codigos) {
        const rol = await this.prisma.rol.findUnique({ where: { id: rolId } });
        if (!rol)
            throw new NotFoundException('Rol no encontrado');
        if (rol.codigo === 'ADMIN')
            throw new BadRequestException('Los permisos del administrador no se modifican');
        const permisos = await this.prisma.permiso.findMany({
            where: { codigo: { in: codigos } },
        });
        if (permisos.length !== codigos.length)
            throw new BadRequestException('Hay permisos que no existen');
        await this.prisma.$transaction([
            this.prisma.rolPermiso.deleteMany({ where: { rolId } }),
            this.prisma.rolPermiso.createMany({
                data: permisos.map((p) => ({ rolId, permisoId: p.id })),
            }),
        ]);
        await this.bitacora.registrar('ACTUALIZAR', 'Rol', rolId, {
            permisos: codigos,
        });
        return { mensaje: 'Permisos actualizados' };
    }
};
UsuariosService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        BitacoraService])
], UsuariosService);
export { UsuariosService };
//# sourceMappingURL=usuarios.service.js.map