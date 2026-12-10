import { parseFecha } from './fechas.js';
import type { FechaISO } from './tipos.js';

/**
 * N° de crédito con el formato que usa la empresa: AAAAMMDD-NN-XX
 * (fecha, correlativo del día con 2 dígitos, código del producto).
 * Ej.: generarNumeroCredito('2026-10-13', 4, 'PE') → "20261013-04-PE"
 */
export function generarNumeroCredito(
  fecha: FechaISO,
  correlativo: number,
  codigoProducto: string,
): string {
  parseFecha(fecha);
  if (!Number.isInteger(correlativo) || correlativo < 1) {
    throw new Error('El correlativo debe ser un entero positivo');
  }
  const codigo = codigoProducto.trim().toUpperCase();
  if (!/^[A-Z]{1,10}$/.test(codigo))
    throw new Error('Código de producto inválido');
  return `${fecha.replaceAll('-', '')}-${String(correlativo).padStart(2, '0')}-${codigo}`;
}
