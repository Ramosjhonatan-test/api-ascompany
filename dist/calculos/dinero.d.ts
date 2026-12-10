import { Decimal } from 'decimal.js';
export declare const D: typeof Decimal;
export type Dec = InstanceType<typeof D>;
export type Numerico = Dec | number | string;
export declare const dec: (v: Numerico) => Dec;
export declare const r2: (v: Numerico) => Dec;
export declare const CERO: Decimal;
export declare const sumar: (valores: Numerico[]) => Dec;
