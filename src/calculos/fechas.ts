import type { FechaISO, Frecuencia } from './tipos.js';

/** Las fechas se manejan en UTC para que la zona horaria no cambie el día. */
export function parseFecha(f: FechaISO): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f)) throw new Error(`Fecha inválida: ${f}`);
  const d = new Date(`${f}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || formatFecha(d) !== f) {
    throw new Error(`Fecha inválida: ${f}`);
  }
  return d;
}

export function formatFecha(d: Date): FechaISO {
  return d.toISOString().slice(0, 10);
}

export function sumarDias(f: FechaISO, dias: number): FechaISO {
  const d = parseFecha(f);
  d.setUTCDate(d.getUTCDate() + dias);
  return formatFecha(d);
}

/** Suma meses respetando fin de mes (31-ene + 1 mes = 28/29-feb). */
export function sumarMeses(f: FechaISO, meses: number): FechaISO {
  const d = parseFecha(f);
  const dia = d.getUTCDate();
  const destino = new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + meses, 1),
  );
  const ultimoDia = new Date(
    Date.UTC(destino.getUTCFullYear(), destino.getUTCMonth() + 1, 0),
  ).getUTCDate();
  destino.setUTCDate(Math.min(dia, ultimoDia));
  return formatFecha(destino);
}

/** Días calendario entre dos fechas (b − a). */
export function diferenciaDias(a: FechaISO, b: FechaISO): number {
  return Math.round(
    (parseFecha(b).getTime() - parseFecha(a).getTime()) / 86_400_000,
  );
}

export interface OpcionesCalendario {
  /** Fechas "AAAA-MM-DD" de feriados (tabla Feriados). */
  feriados?: Iterable<FechaISO>;
  /** Días de la semana no hábiles: 0 = domingo … 6 = sábado. Por defecto sábado y domingo, como WORKDAY de Excel. */
  diasNoHabiles?: number[];
}

export function esHabil(
  f: FechaISO,
  feriados: Set<FechaISO>,
  noHabiles: number[],
): boolean {
  return !noHabiles.includes(parseFecha(f).getUTCDay()) && !feriados.has(f);
}

/** Si la fecha cae en día no hábil o feriado, se corre al siguiente día hábil. */
export function siguienteHabil(
  f: FechaISO,
  feriados: Set<FechaISO>,
  noHabiles: number[],
): FechaISO {
  let actual = f;
  for (let i = 0; i < 60 && !esHabil(actual, feriados, noHabiles); i++) {
    actual = sumarDias(actual, 1);
  }
  return actual;
}

const PASO: Record<Frecuencia, { dias?: number; meses?: number }> = {
  DIARIA: { dias: 1 },
  SEMANAL: { dias: 7 },
  QUINCENAL: { dias: 14 },
  MENSUAL: { meses: 1 },
  BIMESTRAL: { meses: 2 },
  TRIMESTRAL: { meses: 3 },
  CUATRIMESTRAL: { meses: 4 },
  SEMESTRAL: { meses: 6 },
  ANUAL: { meses: 12 },
};

function avanzar(
  base: FechaISO,
  frecuencia: Frecuencia,
  periodos: number,
): FechaISO {
  const p = PASO[frecuencia];
  return p.meses
    ? sumarMeses(base, p.meses * periodos)
    : sumarDias(base, p.dias! * periodos);
}

/**
 * Fechas de vencimiento de las cuotas.
 * Cada fecha se calcula desde la fecha base (no desde la anterior), así las cuotas
 * semanales caen siempre el mismo día de la semana y no se van corriendo
 * (error observado en la plantilla Excel, que avanza 4 días hábiles por semana).
 */
export function calcularFechasVencimiento(params: {
  fechaDesembolso: FechaISO;
  frecuencia: Frecuencia;
  numeroCuotas: number;
  fechaPrimeraCuota?: FechaISO;
  calendario?: OpcionesCalendario;
}): FechaISO[] {
  const { fechaDesembolso, frecuencia, numeroCuotas, fechaPrimeraCuota } =
    params;
  const feriados = new Set(params.calendario?.feriados ?? []);
  const noHabiles = params.calendario?.diasNoHabiles ?? [0, 6];

  if (
    fechaPrimeraCuota &&
    diferenciaDias(fechaDesembolso, fechaPrimeraCuota) <= 0
  ) {
    throw new Error(
      'La primera cuota debe vencer después de la fecha de desembolso',
    );
  }

  const fechas: FechaISO[] = [];
  for (let k = 1; k <= numeroCuotas; k++) {
    let f =
      frecuencia === 'DIARIA'
        ? // Cuotas diarias: un día hábil después de la anterior.
          sumarDias(
            k === 1
              ? fechaPrimeraCuota
                ? sumarDias(fechaPrimeraCuota, -1)
                : fechaDesembolso
              : fechas[k - 2],
            1,
          )
        : fechaPrimeraCuota
          ? avanzar(fechaPrimeraCuota, frecuencia, k - 1)
          : avanzar(fechaDesembolso, frecuencia, k);
    f = siguienteHabil(f, feriados, noHabiles);
    // Garantiza fechas estrictamente crecientes aunque dos ajustes coincidan.
    if (k > 1 && diferenciaDias(fechas[k - 2], f) <= 0) {
      f = siguienteHabil(sumarDias(fechas[k - 2], 1), feriados, noHabiles);
    }
    fechas.push(f);
  }
  return fechas;
}
