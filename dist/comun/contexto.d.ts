import { type NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
export interface UsuarioSesion {
    id: number;
    username: string;
    nombreCompleto: string;
    rol: string;
    permisos: string[];
    debeCambiarPassword: boolean;
}
export interface Contexto {
    usuario?: UsuarioSesion;
    ip?: string;
    userAgent?: string;
}
export declare const contexto: {
    actual: () => Contexto;
    ejecutar: <T>(ctx: Contexto, fn: () => T) => T;
};
export declare class ContextoMiddleware implements NestMiddleware {
    use(req: Request, _res: Response, next: NextFunction): void;
}
