import { ConfigService } from '@nestjs/config';
import { BitacoraService } from '../bitacora/bitacora.service.js';
import type { TipoDocumento } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { type TipoPersona } from './requisitos.js';
export declare class DocumentosService {
    private readonly prisma;
    private readonly bitacora;
    private readonly log;
    private readonly almacen;
    constructor(prisma: PrismaService, bitacora: BitacoraService, config: ConfigService);
    private dueno;
    private existe;
    expediente(persona: TipoPersona, id: number): Promise<{
        requisitos: {
            documentos: {
                id: number;
                creadoEn: Date;
                tipo: TipoDocumento;
                observacion: string | null;
                nombreOriginal: string;
                mimeType: string;
                tamano: number;
                subidoPor: {
                    nombres: string;
                    apellidos: string;
                } | null;
            }[];
            tipo: TipoDocumento;
            nombre: string;
            obligatorio: boolean;
            ayuda: string;
        }[];
        resumen: {
            obligatorios: number;
            cumplidos: number;
            completo: boolean;
            faltantes: string[];
        };
    }>;
    resumenes(persona: TipoPersona, ids: number[]): Promise<Map<number, {
        obligatorios: number;
        cumplidos: number;
        completo: boolean;
        faltantes: string[];
    }>>;
    subir(persona: TipoPersona, id: number, tipo: TipoDocumento, archivo: Express.Multer.File | undefined, observacion?: string): Promise<{
        id: number;
        creadoEn: Date;
        tipo: TipoDocumento;
        observacion: string | null;
        nombreOriginal: string;
        mimeType: string;
        tamano: number;
        subidoPor: {
            nombres: string;
            apellidos: string;
        } | null;
    }>;
    archivo(id: number): Promise<{
        documento: {
            id: number;
            creadoEn: Date;
            sha256: string;
            tipo: TipoDocumento;
            observacion: string | null;
            garanteId: number | null;
            clienteId: number | null;
            nombreOriginal: string;
            archivo: string;
            mimeType: string;
            tamano: number;
            subidoPorId: number | null;
        };
        contenido: NonSharedBuffer;
    }>;
    eliminar(id: number): Promise<void>;
    expedientePrestamo(prestamoId: number): Promise<{
        cliente: {
            obligatorios: number;
            cumplidos: number;
            completo: boolean;
            faltantes: string[];
        };
        garantes: {
            obligatorios: number;
            cumplidos: number;
            completo: boolean;
            faltantes: string[];
            id: number;
            nombres: string;
            apellidoPaterno: string | null;
            apellidoMaterno: string | null;
        }[];
        completo: boolean;
        exigido: boolean;
    }>;
    exigido(): Promise<boolean>;
}
