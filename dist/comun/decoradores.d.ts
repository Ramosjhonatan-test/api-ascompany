export declare const CLAVE_PUBLICO = "esPublico";
export declare const CLAVE_PERMISOS = "permisos";
export declare const CLAVE_SIN_CAMBIO_PASSWORD = "permitirSinCambioPassword";
export declare const Publico: () => import("@nestjs/common").CustomDecorator<string>;
export declare const Permisos: (...permisos: string[]) => import("@nestjs/common").CustomDecorator<string>;
export declare const PermitirSinCambioPassword: () => import("@nestjs/common").CustomDecorator<string>;
export declare const UsuarioActual: (...dataOrPipes: unknown[]) => ParameterDecorator;
