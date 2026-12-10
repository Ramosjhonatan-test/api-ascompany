import { PaginacionDto } from '../comun/util.js';
export declare class CrearUsuarioDto {
    username: string;
    password: string;
    nombres: string;
    apellidos: string;
    ci?: string;
    email?: string;
    telefono?: string;
    rolId: number;
}
declare const ActualizarUsuarioDto_base: import("@nestjs/common").Type<Partial<CrearUsuarioDto>>;
export declare class ActualizarUsuarioDto extends ActualizarUsuarioDto_base {
}
export declare class EstadoUsuarioDto {
    activo: boolean;
}
export declare class RestablecerPasswordDto {
    password: string;
}
export declare class FiltroUsuariosDto extends PaginacionDto {
    rolId?: number;
}
export declare class PermisosRolDto {
    permisos: string[];
}
export {};
