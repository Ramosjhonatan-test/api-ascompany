import { AsyncLocalStorage } from 'node:async_hooks';
import { Injectable, type NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

/** Usuario autenticado, cargado desde la BD en cada solicitud (rol y permisos al día). */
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

const almacen = new AsyncLocalStorage<Contexto>();

/** Datos de la solicitud en curso, accesibles desde cualquier servicio (para la bitácora). */
export const contexto = {
  actual: (): Contexto => almacen.getStore() ?? {},
  ejecutar: <T>(ctx: Contexto, fn: () => T): T => almacen.run(ctx, fn),
};

@Injectable()
export class ContextoMiddleware implements NestMiddleware {
  use(req: Request, _res: Response, next: NextFunction) {
    almacen.run(
      { ip: req.ip, userAgent: req.get('user-agent')?.slice(0, 255) },
      () => next(),
    );
  }
}
