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
import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Put, Query, } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Permisos } from '../comun/decoradores.js';
import { ActualizarUsuarioDto, CrearUsuarioDto, EstadoUsuarioDto, FiltroUsuariosDto, PermisosRolDto, RestablecerPasswordDto, } from './usuarios.dto.js';
import { UsuariosService } from './usuarios.service.js';
let UsuariosController = class UsuariosController {
    usuarios;
    constructor(usuarios) {
        this.usuarios = usuarios;
    }
    listar(f) {
        return this.usuarios.listar(f);
    }
    asesores() {
        return this.usuarios.asesores();
    }
    obtener(id) {
        return this.usuarios.obtener(id);
    }
    crear(dto) {
        return this.usuarios.crear(dto);
    }
    actualizar(id, dto) {
        return this.usuarios.actualizar(id, dto);
    }
    estado(id, dto) {
        return this.usuarios.cambiarEstado(id, dto.activo);
    }
    restablecer(id, dto) {
        return this.usuarios.restablecerPassword(id, dto.password);
    }
    roles() {
        return this.usuarios.roles();
    }
    permisos() {
        return this.usuarios.permisos();
    }
    permisosRol(id, dto) {
        return this.usuarios.actualizarPermisosRol(id, dto.permisos);
    }
};
__decorate([
    Get('usuarios'),
    Permisos('usuarios.ver'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FiltroUsuariosDto]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "listar", null);
__decorate([
    Get('usuarios/asesores'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "asesores", null);
__decorate([
    Get('usuarios/:id'),
    Permisos('usuarios.ver'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "obtener", null);
__decorate([
    Post('usuarios'),
    Permisos('usuarios.gestionar'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CrearUsuarioDto]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "crear", null);
__decorate([
    Patch('usuarios/:id'),
    Permisos('usuarios.gestionar'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, ActualizarUsuarioDto]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "actualizar", null);
__decorate([
    Patch('usuarios/:id/estado'),
    Permisos('usuarios.gestionar'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, EstadoUsuarioDto]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "estado", null);
__decorate([
    Post('usuarios/:id/restablecer-password'),
    Permisos('usuarios.gestionar'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, RestablecerPasswordDto]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "restablecer", null);
__decorate([
    Get('roles'),
    Permisos('usuarios.ver', 'roles.gestionar'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "roles", null);
__decorate([
    Get('permisos'),
    Permisos('roles.gestionar'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "permisos", null);
__decorate([
    Put('roles/:id/permisos'),
    Permisos('roles.gestionar'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, PermisosRolDto]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "permisosRol", null);
UsuariosController = __decorate([
    ApiTags('Usuarios y roles'),
    ApiBearerAuth(),
    Controller(),
    __metadata("design:paramtypes", [UsuariosService])
], UsuariosController);
export { UsuariosController };
//# sourceMappingURL=usuarios.controller.js.map