import type { UsuarioSesion } from '../comun/contexto.js';
import { AuthService } from './auth.service.js';
declare class LoginDto {
    username: string;
    password: string;
}
declare class CambiarPasswordDto {
    actual: string;
    nueva: string;
}
export declare class AuthController {
    private readonly auth;
    constructor(auth: AuthService);
    login(dto: LoginDto): Promise<{
        accessToken: string;
        usuario: UsuarioSesion & {
            email: string | null;
        };
    }>;
    perfil(u: UsuarioSesion): Promise<UsuarioSesion & {
        email: string | null;
    }>;
    cambiarPassword(u: UsuarioSesion, dto: CambiarPasswordDto): Promise<{
        mensaje: string;
    }>;
}
export {};
