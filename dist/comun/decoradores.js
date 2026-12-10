import { createParamDecorator, SetMetadata, } from '@nestjs/common';
export const CLAVE_PUBLICO = 'esPublico';
export const CLAVE_PERMISOS = 'permisos';
export const CLAVE_SIN_CAMBIO_PASSWORD = 'permitirSinCambioPassword';
export const Publico = () => SetMetadata(CLAVE_PUBLICO, true);
export const Permisos = (...permisos) => SetMetadata(CLAVE_PERMISOS, permisos);
export const PermitirSinCambioPassword = () => SetMetadata(CLAVE_SIN_CAMBIO_PASSWORD, true);
export const UsuarioActual = createParamDecorator((_, ctx) => ctx.switchToHttp().getRequest().usuario);
//# sourceMappingURL=decoradores.js.map