import {
  type CanActivate,
  type ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
  SetMetadata,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request, Response } from 'express';

/**
 * Límite de solicitudes por IP y por ruta (ventana fija, en memoria).
 * Reemplaza a @nestjs/throttler, que se publica en CommonJS y no carga en Vercel
 * porque @nestjs/common ahora es solo ESM. En Vercel cada instancia lleva su propia
 * cuenta, igual que hacía el almacenamiento en memoria de throttler.
 */
export interface ReglaLimite {
  /** Solicitudes permitidas dentro de la ventana. */
  limite: number;
  /** Duración de la ventana en milisegundos. */
  ventana: number;
}

/** Límite general: 300 solicitudes por minuto por IP y ruta. */
export const LIMITE_GENERAL: ReglaLimite = { limite: 300, ventana: 60_000 };

const CLAVE_LIMITE = 'limite-solicitudes';

/** Límite más estricto para una ruta o un controlador completo (login, consulta pública…). */
export const Limite = (regla: ReglaLimite) => SetMetadata(CLAVE_LIMITE, regla);

@Injectable()
export class LimiteGuard implements CanActivate {
  private readonly cuentas = new Map<string, { n: number; hasta: number }>();
  private ultimaLimpieza = 0;

  constructor(private readonly reflector: Reflector) {}

  canActivate(ctx: ExecutionContext) {
    const regla =
      this.reflector.getAllAndOverride<ReglaLimite | undefined>(CLAVE_LIMITE, [
        ctx.getHandler(),
        ctx.getClass(),
      ]) ?? LIMITE_GENERAL;
    const req = ctx.switchToHttp().getRequest<Request>();
    const ahora = Date.now();
    this.limpiar(ahora);

    const clave = `${req.ip ?? '?'}|${ctx.getClass().name}.${ctx.getHandler().name}`;
    let c = this.cuentas.get(clave);
    if (!c || c.hasta <= ahora) {
      c = { n: 0, hasta: ahora + regla.ventana };
      this.cuentas.set(clave, c);
    }
    c.n++;
    if (c.n > regla.limite) {
      const segundos = Math.ceil((c.hasta - ahora) / 1000);
      ctx
        .switchToHttp()
        .getResponse<Response>()
        .setHeader('Retry-After', String(segundos));
      throw new HttpException(
        'Demasiados intentos. Espere un momento e intente de nuevo.',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    return true;
  }

  /** Quita las cuentas vencidas cada minuto para no acumular memoria. */
  private limpiar(ahora: number) {
    if (ahora - this.ultimaLimpieza < 60_000) return;
    this.ultimaLimpieza = ahora;
    for (const [k, c] of this.cuentas)
      if (c.hasta <= ahora) this.cuentas.delete(k);
  }
}
