import { type Dec, type Numerico } from './dinero.js';
import type { Frecuencia } from './tipos.js';
export declare const MESES_POR_PERIODO: Record<Frecuencia, Numerico>;
export declare function tasaPorPeriodo(tem: Numerico, frecuencia: Frecuencia): Dec;
export declare function tasaAnualNominal(tem: Numerico): Dec;
