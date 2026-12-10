import { BadRequestException } from '@nestjs/common';
import { Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import type { FechaISO } from '../calculos/index.js';

/** Zona horaria de la empresa (El Alto, Bolivia). */
export const ZONA_HORARIA = 'America/La_Paz';

/** Fecha de hoy en Bolivia, "AAAA-MM-DD". */
export function hoyISO(): FechaISO {
  return new Intl.DateTimeFormat('en-CA', { timeZone: ZONA_HORARIA }).format(
    new Date(),
  );
}

/** Columna DATE de PostgreSQL (llega como Date a medianoche UTC) → "AAAA-MM-DD". */
export function aISO(d: Date): FechaISO {
  return d.toISOString().slice(0, 10);
}

/** "AAAA-MM-DD" → Date para guardar en una columna DATE. */
export function aFecha(f: FechaISO): Date {
  return new Date(`${f}T00:00:00Z`);
}

/** Ejecuta una función del motor de cálculo y convierte sus errores de validación en 400. */
export function negocio<T>(fn: () => T): T {
  try {
    return fn();
  } catch (e) {
    if (e instanceof Error && !(e instanceof TypeError))
      throw new BadRequestException(e.message);
    throw e;
  }
}

export class PaginacionDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  pagina: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(200)
  porPagina: number = 20;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  buscar?: string;
}

export const paginar = (p: PaginacionDto) => ({
  skip: (p.pagina - 1) * p.porPagina,
  take: p.porPagina,
});

export const resultadoPaginado = <T>(
  datos: T[],
  total: number,
  p: PaginacionDto,
) => ({
  datos,
  total,
  pagina: p.pagina,
  porPagina: p.porPagina,
  paginas: Math.max(1, Math.ceil(total / p.porPagina)),
});
