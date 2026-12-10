import type { TipoDocumento } from '../generated/prisma/client.js';
export type TipoPersona = 'cliente' | 'garante';
export interface Requisito {
    tipo: TipoDocumento;
    nombre: string;
    obligatorio: boolean;
    ayuda: string;
}
export declare const REQUISITOS: Record<TipoPersona, Requisito[]>;
export declare function evaluarExpediente(persona: TipoPersona, tiposSubidos: Iterable<TipoDocumento>): {
    obligatorios: number;
    cumplidos: number;
    completo: boolean;
    faltantes: string[];
};
