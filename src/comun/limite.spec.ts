import { HttpException } from '@nestjs/common';
import type { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { describe, expect, it, vi } from 'vitest';
import { Limite, LimiteGuard } from './limite.js';

class Ctrl {
  @Limite({ limite: 2, ventana: 1000 })
  entrar() {}
  listar() {}
}

const contexto = (
  ip: string,
  metodo: 'entrar' | 'listar',
  res = { setHeader: vi.fn() },
) =>
  ({
    getHandler: () => Ctrl.prototype[metodo],
    getClass: () => Ctrl,
    switchToHttp: () => ({
      getRequest: () => ({ ip }),
      getResponse: () => res,
    }),
  }) as unknown as ExecutionContext;

describe('LimiteGuard', () => {
  it('bloquea al superar el límite de la ruta y avisa cuándo reintentar', () => {
    const g = new LimiteGuard(new Reflector());
    expect(g.canActivate(contexto('1.1.1.1', 'entrar'))).toBe(true);
    expect(g.canActivate(contexto('1.1.1.1', 'entrar'))).toBe(true);
    const res = { setHeader: vi.fn() };
    let error: unknown;
    try {
      g.canActivate(contexto('1.1.1.1', 'entrar', res));
    } catch (e) {
      error = e;
    }
    expect((error as HttpException).getStatus()).toBe(429);
    expect(res.setHeader).toHaveBeenCalledWith('Retry-After', '1');
    // Otra IP y otra ruta llevan su propia cuenta
    expect(g.canActivate(contexto('2.2.2.2', 'entrar'))).toBe(true);
    expect(g.canActivate(contexto('1.1.1.1', 'listar'))).toBe(true);
  });

  it('reinicia la cuenta cuando termina la ventana', () => {
    vi.useFakeTimers();
    try {
      const g = new LimiteGuard(new Reflector());
      g.canActivate(contexto('1.1.1.1', 'entrar'));
      g.canActivate(contexto('1.1.1.1', 'entrar'));
      vi.advanceTimersByTime(1001);
      expect(g.canActivate(contexto('1.1.1.1', 'entrar'))).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });
});
