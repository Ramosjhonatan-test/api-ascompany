import { CERO, dec, r2, sumar, type Dec, type Numerico } from './dinero.js';
import {
  CATEGORIAS_CARTERA_DEFECTO,
  clasificarCartera,
  diasAtraso,
  interesPenal,
  TRAMOS_MORA_DEFECTO,
  type CategoriaCartera,
  type CodigoCartera,
  type TramoMora,
} from './mora.js';
import type { SaldoCuota } from './prelacion-pago.js';
import type { FechaISO } from './tipos.js';

export type EstadoCuotaBD = 'PENDIENTE' | 'PARCIAL' | 'PAGADA' | 'REPROGRAMADA';

export interface CuotaRegistrada {
  id: number;
  numero: number;
  fechaVencimiento: FechaISO;
  capital: Numerico;
  interes: Numerico;
  costoAdicional: Numerico;
  capitalPagado: Numerico;
  interesPagado: Numerico;
  costoPagado: Numerico;
  moraPagada: Numerico;
  estado: EstadoCuotaBD;
}

export interface ReglasMora {
  tramos?: TramoMora[];
  categorias?: CategoriaCartera[];
  baseDias?: number;
  /** Cargo fijo (Bs) que se suma a cada cuota en mora. */
  cargoFijo?: Numerico;
}

export interface Pendiente {
  capital: Dec;
  interes: Dec;
  costo: Dec;
  mora: Dec;
  total: Dec;
}

export interface CuotaEstado {
  id: number;
  numero: number;
  fechaVencimiento: FechaISO;
  estado: EstadoCuotaBD;
  diasAtraso: number;
  vencida: boolean;
  /** Mora generada a la fecha de corte (antes de descontar lo pagado). */
  moraGenerada: Dec;
  pendiente: Pendiente;
}

export interface ResumenCuenta {
  fechaCorte: FechaISO;
  capitalPendiente: Dec;
  interesPendiente: Dec;
  costoPendiente: Dec;
  moraPendiente: Dec;
  totalPendiente: Dec;
  /** Lo exigible hoy: cuotas vencidas (con su mora). */
  totalVencido: Dec;
  capitalVencido: Dec;
  cuotasPagadas: number;
  cuotasPendientes: number;
  cuotasVencidas: number;
  diasAtrasoMaximo: number;
  categoria: CodigoCartera;
  proximaCuota: {
    numero: number;
    fechaVencimiento: FechaISO;
    total: Dec;
  } | null;
}

const noNegativo = (v: Dec) => (v.lt(0) ? CERO : v);

/**
 * Estado de cuenta de un préstamo a una fecha de corte.
 *
 * Mora de una cuota vencida = interés penal sobre su capital pendiente
 * (tasa del tramo según días de atraso × días / 360) + cargo fijo − mora ya pagada.
 * Las cuotas REPROGRAMADAS no se cobran (su saldo pasó al nuevo plan).
 */
export function calcularEstadoCuenta(
  cuotas: CuotaRegistrada[],
  fechaCorte: FechaISO,
  reglas: ReglasMora = {},
): { cuotas: CuotaEstado[]; resumen: ResumenCuenta } {
  const tramos = reglas.tramos ?? TRAMOS_MORA_DEFECTO;
  const categorias = reglas.categorias ?? CATEGORIAS_CARTERA_DEFECTO;
  const cargoFijo = dec(reglas.cargoFijo ?? 0);

  const vigentes = [...cuotas]
    .filter((c) => c.estado !== 'REPROGRAMADA')
    .sort((a, b) => a.numero - b.numero);

  const detalle: CuotaEstado[] = vigentes.map((c) => {
    const capital = noNegativo(dec(c.capital).minus(c.capitalPagado));
    const interes = noNegativo(dec(c.interes).minus(c.interesPagado));
    const costo = noNegativo(dec(c.costoAdicional).minus(c.costoPagado));
    const debe = capital.plus(interes).plus(costo).gt(0);
    const dias = debe ? diasAtraso(c.fechaVencimiento, fechaCorte) : 0;

    let moraGenerada = CERO;
    if (dias > 0 && capital.gt(0)) {
      moraGenerada = interesPenal({
        base: capital,
        diasAtraso: dias,
        tramos,
        baseDias: reglas.baseDias,
      }).plus(cargoFijo);
    }
    const mora = r2(noNegativo(moraGenerada.minus(c.moraPagada)));

    return {
      id: c.id,
      numero: c.numero,
      fechaVencimiento: c.fechaVencimiento,
      estado: c.estado,
      diasAtraso: dias,
      vencida: dias > 0,
      moraGenerada,
      pendiente: {
        capital,
        interes,
        costo,
        mora,
        total: capital.plus(interes).plus(costo).plus(mora),
      },
    };
  });

  const pendientes = detalle.filter((c) => c.pendiente.total.gt(0));
  const vencidas = pendientes.filter((c) => c.vencida);
  const futuras = pendientes.filter((c) => !c.vencida);
  const diasMax = Math.max(0, ...vencidas.map((c) => c.diasAtraso));
  const suma = (lista: CuotaEstado[], k: keyof Pendiente) =>
    sumar(lista.map((c) => c.pendiente[k]));

  return {
    cuotas: detalle,
    resumen: {
      fechaCorte,
      capitalPendiente: suma(pendientes, 'capital'),
      interesPendiente: suma(pendientes, 'interes'),
      costoPendiente: suma(pendientes, 'costo'),
      moraPendiente: suma(pendientes, 'mora'),
      totalPendiente: suma(pendientes, 'total'),
      totalVencido: suma(vencidas, 'total'),
      capitalVencido: suma(vencidas, 'capital'),
      cuotasPagadas: detalle.length - pendientes.length,
      cuotasPendientes: pendientes.length,
      cuotasVencidas: vencidas.length,
      diasAtrasoMaximo: diasMax,
      categoria: clasificarCartera(diasMax, categorias),
      proximaCuota: futuras[0]
        ? {
            numero: futuras[0].numero,
            fechaVencimiento: futuras[0].fechaVencimiento,
            total: futuras[0].pendiente.total,
          }
        : null,
    },
  };
}

/** Saldos por cuota listos para `aplicarPago` (solo las que deben algo). */
export function saldosParaPago(estado: CuotaEstado[]): SaldoCuota[] {
  return estado
    .filter((c) => c.pendiente.total.gt(0))
    .map((c) => ({
      cuotaId: c.id,
      numero: c.numero,
      mora: c.pendiente.mora,
      interes: c.pendiente.interes,
      costo: c.pendiente.costo,
      capital: c.pendiente.capital,
    }));
}
