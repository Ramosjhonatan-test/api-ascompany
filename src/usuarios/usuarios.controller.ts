import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Permisos } from '../comun/decoradores.js';
import {
  ActualizarUsuarioDto,
  CrearUsuarioDto,
  EstadoUsuarioDto,
  FiltroUsuariosDto,
  PermisosRolDto,
  RestablecerPasswordDto,
} from './usuarios.dto.js';
import { UsuariosService } from './usuarios.service.js';

@ApiTags('Usuarios y roles')
@ApiBearerAuth()
@Controller()
export class UsuariosController {
  constructor(private readonly usuarios: UsuariosService) {}

  @Get('usuarios')
  @Permisos('usuarios.ver')
  listar(@Query() f: FiltroUsuariosDto) {
    return this.usuarios.listar(f);
  }

  @Get('usuarios/asesores')
  asesores() {
    return this.usuarios.asesores();
  }

  @Get('usuarios/:id')
  @Permisos('usuarios.ver')
  obtener(@Param('id', ParseIntPipe) id: number) {
    return this.usuarios.obtener(id);
  }

  @Post('usuarios')
  @Permisos('usuarios.gestionar')
  crear(@Body() dto: CrearUsuarioDto) {
    return this.usuarios.crear(dto);
  }

  @Patch('usuarios/:id')
  @Permisos('usuarios.gestionar')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ActualizarUsuarioDto,
  ) {
    return this.usuarios.actualizar(id, dto);
  }

  @Patch('usuarios/:id/estado')
  @Permisos('usuarios.gestionar')
  estado(@Param('id', ParseIntPipe) id: number, @Body() dto: EstadoUsuarioDto) {
    return this.usuarios.cambiarEstado(id, dto.activo);
  }

  @Post('usuarios/:id/restablecer-password')
  @Permisos('usuarios.gestionar')
  restablecer(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: RestablecerPasswordDto,
  ) {
    return this.usuarios.restablecerPassword(id, dto.password);
  }

  @Get('roles')
  @Permisos('usuarios.ver', 'roles.gestionar')
  roles() {
    return this.usuarios.roles();
  }

  @Get('permisos')
  @Permisos('roles.gestionar')
  permisos() {
    return this.usuarios.permisos();
  }

  @Put('roles/:id/permisos')
  @Permisos('roles.gestionar')
  permisosRol(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: PermisosRolDto,
  ) {
    return this.usuarios.actualizarPermisosRol(id, dto.permisos);
  }
}
