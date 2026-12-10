import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import { PrismaService } from '../prisma/prisma.service.js';
import { contexto, type UsuarioSesion } from './contexto.js';
import {
  CLAVE_PERMISOS,
  CLAVE_PUBLICO,
  CLAVE_SIN_CAMBIO_PASSWORD,
} from './decoradores.js';

type SolicitudConUsuario = Request & { usuario?: UsuarioSesion };

/**
 * Guard global de autenticación: toda ruta exige un token JWT válido salvo las marcadas @Publico().
 * El usuario, su rol y permisos se leen de la base de datos en cada solicitud, así un usuario
 * desactivado o un cambio de rol surten efecto de inmediato (ISO/IEC 27002 5.18).
 */
@Injectable()
export class AutenticacionGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly jwt: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const destino = [ctx.getHandler(), ctx.getClass()];
    if (this.reflector.getAllAndOverride<boolean>(CLAVE_PUBLICO, destino))
      return true;

    const req = ctx.switchToHttp().getRequest<SolicitudConUsuario>();
    const [tipo, token] = req.headers.authorization?.split(' ') ?? [];
    if (tipo !== 'Bearer' || !token)
      throw new UnauthorizedException('Debe iniciar sesión');

    let sub: number;
    try {
      ({ sub } = await this.jwt.verifyAsync<{ sub: number }>(token));
    } catch {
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

    const usuario: UsuarioSesion = {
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
}

/** Guard global de autorización por permisos del rol. */
@Injectable()
export class PermisosGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(ctx: ExecutionContext): boolean {
    const destino = [ctx.getHandler(), ctx.getClass()];
    if (this.reflector.getAllAndOverride<boolean>(CLAVE_PUBLICO, destino))
      return true;

    const usuario = ctx
      .switchToHttp()
      .getRequest<SolicitudConUsuario>().usuario;
    if (!usuario) throw new UnauthorizedException();

    if (
      usuario.debeCambiarPassword &&
      !this.reflector.getAllAndOverride<boolean>(
        CLAVE_SIN_CAMBIO_PASSWORD,
        destino,
      )
    ) {
      throw new ForbiddenException(
        'Debe cambiar su contraseña antes de continuar',
      );
    }

    const requeridos = this.reflector.getAllAndOverride<string[]>(
      CLAVE_PERMISOS,
      destino,
    );
    if (!requeridos?.length) return true;
    if (requeridos.some((p) => usuario.permisos.includes(p))) return true;
    throw new ForbiddenException('No tiene permiso para esta operación');
  }
}
