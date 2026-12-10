import { CERO, dec, r2, sumar, type Dec, type Numerico } from './dinero.js';
import {
  calcularFechasVencimiento,
  type OpcionesCalendario,
} from './fechas.js';
import { tasaPorPeriodo } from './tasas.js';
import type { FechaISO, Frecuencia, SistemaAmortizacion } from './tipos.js';

export interface DatosPlanPagos {
  monto: Numerico;
  /** Tasa efectiva mensual como fracción (0.03 = 3 %). */
  tasaMensual: Numerico;
  frecuencia: Frecuencia;
  numeroCuotas: number;
  sistema: SistemaAmortizacion;
  fechaDesembolso: FechaISO;
  fechaPrimeraCuota?: FechaISO;
  /** Costos y/o seguro de desgravamen: monto fijo total del crédito. */
  costoFijoTotal?: Numerico;
  /** Costos y/o seguro: tasa adicional por periodo aplicada sobre el saldo. */
  tasaAdicional?: Numerico;
  calendario?: OpcionesCalendario;
}

export interface CuotaPlan {
  numero: number;
  fechaVencimiento: FechaISO;
  saldoInicial: Dec;
  capital: Dec;
  interes: Dec;
  costoAdicional: Dec;
  /** capital + interés + costo adicional */
  total: Dec;
  saldoFinal: Dec;
}

export interface PlanPagos {
  tasaPeriodo: Dec;
  cuotas: CuotaPlan[];
  totalCapital: Dec;
  totalInteres: Dec;
  totalCostos: Dec;
  totalPagar: Dec;
}

/** Cuota fija del sistema francés: C = P·i / [1 − (1 + i)^−n]. */
export function cuotaFrancesa(
  monto: Numerico,
  tasaPeriodo: Numerico,
  n: number,
): Dec {
  const P = dec(monto);
  const i = dec(tasaPeriodo);
  if (i.isZero()) return P.div(n);
  return P.times(i).div(dec(1).minus(i.plus(1).pow(-n)));
}

function validar(d: DatosPlanPagos) {
  if (!dec(d.monto).gt(0)) throw new Error('El monto debe ser mayor a cero');
  if (dec(d.tasaMensual).lt(0))
    throw new Error('La tasa no puede ser negativa');
  if (!Number.isInteger(d.numeroCuotas) || d.numeroCuotas < 1) {
    throw new Error('El número de cuotas debe ser un entero mayor a cero');
  }
  if (d.tasaAdicional !== undefined && dec(d.tasaAdicional).lt(0)) {
    throw new Error('La tasa adicional no puede ser negativa');
  }
  if (d.costoFijoTotal !== undefined && dec(d.costoFijoTotal).lt(0)) {
    throw new Error('El costo fijo no puede ser negativo');
  }
}

/**
 * Genera el plan de pagos (cronograma) de un préstamo.
 *
 * - Interés de la cuota k = saldo(k−1) × tasa del periodo.
 * - FRANCES: cuota (capital + interés) constante. ALEMAN: capital constante.
 *   CRECIENTE: capital_k = P × k / (n(n+1)/2).
 * - Costos adicionales = (costo fijo + tasa adicional × Σ saldos) / n, igual en cada cuota
 *   (fórmula de la plantilla "Plan de Pagos v.3").
 * - Todo se redondea a centavos; la última cuota absorbe la diferencia de redondeo
 *   para que el capital sume exactamente el monto prestado.
 */
export function generarPlanPagos(d: DatosPlanPagos): PlanPagos {
  validar(d);
  const n = d.numeroCuotas;
  const P = r2(d.monto);
  const i = tasaPorPeriodo(d.tasaMensual, d.frecuencia);
  const fechas = calcularFechasVencimiento({
    fechaDesembolso: d.fechaDesembolso,
    frecuencia: d.frecuencia,
    numeroCuotas: n,
    fechaPrimeraCuota: d.fechaPrimeraCuota,
    calendario: d.calendario,
  });

  const cuotaFija = r2(cuotaFrancesa(P, i, n));
  const sumaDigitos = (n * (n + 1)) / 2;

  const filas: Omit<CuotaPlan, 'costoAdicional' | 'total'>[] = [];
  let saldo = P;
  for (let k = 1; k <= n; k++) {
    const interes = r2(saldo.times(i));
    let capital: Dec;
    if (k === n) {
      capital = saldo;
    } else if (d.sistema === 'FRANCES') {
      capital = cuotaFija.minus(interes);
    } else if (d.sistema === 'ALEMAN') {
      capital = r2(P.div(n));
    } else {
      capital = r2(P.times(k).div(sumaDigitos));
    }
    if (capital.lt(0)) capital = CERO;
    if (capital.gt(saldo)) capital = saldo;
    const saldoFinal = saldo.minus(capital);
    filas.push({
      numero: k,
      fechaVencimiento: fechas[k - 1],
      saldoInicial: saldo,
      capital,
      interes,
      saldoFinal,
    });
    saldo = saldoFinal;
  }

  // Costos y/o seguro de desgravamen, prorrateados en partes iguales.
  const sumaSaldos = sumar(filas.map((f) => f.saldoInicial));
  const totalCostos = r2(
    dec(d.costoFijoTotal ?? 0).plus(
      dec(d.tasaAdicional ?? 0).times(sumaSaldos),
    ),
  );
  const costoCuota = r2(totalCostos.div(n));
  const costoUltima = totalCostos.minus(costoCuota.times(n - 1));

  const cuotas: CuotaPlan[] = filas.map((f) => {
    const costoAdicional = f.numero === n ? costoUltima : costoCuota;
    return {
      ...f,
      costoAdicional,
      total: f.capital.plus(f.interes).plus(costoAdicional),
    };
  });

  const totalInteres = sumar(cuotas.map((c) => c.interes));
  return {
    tasaPeriodo: i,
    cuotas,
    totalCapital: P,
    totalInteres,
    totalCostos,
    totalPagar: P.plus(totalInteres).plus(totalCostos),
  };
}
