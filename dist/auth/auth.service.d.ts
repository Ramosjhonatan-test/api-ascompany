import { JwtService } from '@nestjs/jwt';
import { BitacoraService } from '../bitacora/bitacora.service.js';
import type { UsuarioSesion } from '../comun/contexto.js';
import { PrismaService } from '../prisma/prisma.service.js';
export declare const MAX_INTENTOS = 5;
export declare const MINUTOS_BLOQUEO = 15;
export declare class AuthService {
    private readonly prisma;
    private readonly jwt;
    private readonly bitacora;
    constructor(prisma: PrismaService, jwt: JwtService, bitacora: BitacoraService);
    login(username: string, password: string): Promise<{
        accessToken: string;
        usuario: UsuarioSesion & {
            email: string | null;
        };
    }>;
    perfil(id: number): Promise<UsuarioSesion & {
        email: string | null;
    }>;
    cambiarPassword(id: number, actual: string, nueva: string): Promise<{
        mensaje: string;
    }>;
}
