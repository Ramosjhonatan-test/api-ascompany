import {
  createParamDecorator,
  SetMetadata,
  type ExecutionContext,
} from '@nestjs/common';
import type { UsuarioSesion } from './contexto.js';

export const CLAVE_PUBLICO = 'esPublico';
export const CLAVE_PERMISOS = 'permisos';
export const CLAVE_SIN_CAMBIO_PASSWORD = 'permitirSinCambioPassword';

/** Ruta accesible sin iniciar sesión (login, salud, consulta de clientes). */
export const Publico = () => SetMetadata(CLAVE_PUBLICO, true);

/** El usuario debe tener al menos uno de estos permisos (OWASP A01). */
export const Permisos = (...permisos: string[]) =>
  SetMetadata(CLAVE_PERMISOS, permisos);

/** Ruta permitida aunque el usuario todavía deba cambiar su contraseña inicial. */
export const PermitirSinCambioPassword = () =>
  SetMetadata(CLAVE_SIN_CAMBIO_PASSWORD, true);

export const UsuarioActual = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): UsuarioSesion =>
    ctx.switchToHttp().getRequest<{ usuario: UsuarioSesion }>().usuario,
);
