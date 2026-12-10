import { CERO, dec, r2, sumar, type Dec, type Numerico } from './dinero.js';

/** Lo que todavía se debe de una cuota (ya descontado lo pagado antes). */
export interface SaldoCuota {
  cuotaId: number;
  numero: number;
  mora: Numerico;
  interes: Numerico;
  costo: Numerico;
  capital: Numerico;
}

export interface AplicacionCuota {
  cuotaId: number;
  numero: number;
  mora: Dec;
  interes: Dec;
  costo: Dec;
  capital: Dec;
  /** true si con este pago la cuota queda sin saldo */
  cancelada: boolean;
}

export interface ResultadoAplicacion {
  detalle: AplicacionCuota[];
  totalMora: Dec;
  totalInteres: Dec;
  totalCosto: Dec;
  totalCapital: Dec;
}

const CONCEPTOS = ['mora', 'interes', 'costo', 'capital'] as const;

export const deudaCuota = (c: SaldoCuota): Dec =>
  sumar(CONCEPTOS.map((k) => c[k]));

/**
 * Reparte un pago entre las cuotas pendientes.
 * Prelación: la cuota más antigua primero y, dentro de cada cuota,
 * mora → interés → costos → capital. No se acepta un pago mayor a la deuda (OWASP A06).
 */
export function aplicarPago(
  cuotasPendientes: SaldoCuota[],
  monto: Numerico,
): ResultadoAplicacion {
  let restante = r2(monto);
  if (restante.lte(0))
    throw new Error('El monto del pago debe ser mayor a cero');

  const ordenadas = [...cuotasPendientes].sort((a, b) => a.numero - b.numero);
  const deudaTotal = sumar(ordenadas.map(deudaCuota));
  if (restante.gt(deudaTotal)) {
    throw new Error(
      `El pago (${restante.toFixed(2)}) supera la deuda total (${deudaTotal.toFixed(2)})`,
    );
  }

  const detalle: AplicacionCuota[] = [];
  for (const cuota of ordenadas) {
    if (restante.lte(0)) break;
    const aplicado = { mora: CERO, interes: CERO, costo: CERO, capital: CERO };
    for (const k of CONCEPTOS) {
      const pendiente = dec(cuota[k]);
      const parte = Dec_min(pendiente, restante);
      aplicado[k] = parte;
      restante = restante.minus(parte);
    }
    const total = sumar(Object.values(aplicado));
    if (total.gt(0)) {
      detalle.push({
        cuotaId: cuota.cuotaId,
        numero: cuota.numero,
        ...aplicado,
        cancelada: total.eq(deudaCuota(cuota)),
      });
    }
  }

  return {
    detalle,
    totalMora: sumar(detalle.map((d) => d.mora)),
    totalInteres: sumar(detalle.map((d) => d.interes)),
    totalCosto: sumar(detalle.map((d) => d.costo)),
    totalCapital: sumar(detalle.map((d) => d.capital)),
  };
}

function Dec_min(a: Dec, b: Dec): Dec {
  return a.lt(b) ? a : b;
}
