/** Tipos del motor de cálculo (independientes de Prisma para poder probarlos solos). */

export type Frecuencia =
  | 'DIARIA'
  | 'SEMANAL'
  | 'QUINCENAL'
  | 'MENSUAL'
  | 'BIMESTRAL'
  | 'TRIMESTRAL'
  | 'CUATRIMESTRAL'
  | 'SEMESTRAL'
  | 'ANUAL';

export type SistemaAmortizacion = 'FRANCES' | 'ALEMAN' | 'CRECIENTE';

/** Fecha de calendario sin hora, formato ISO "AAAA-MM-DD". */
export type FechaISO = string;
