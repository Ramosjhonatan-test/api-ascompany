import { StreamableFile } from '@nestjs/common';
import { SubirDocumentoDto } from './documentos.dto.js';
import { DocumentosService } from './documentos.service.js';
export declare class DocumentosController {
    private readonly documentos;
    constructor(documentos: DocumentosService);
    deCliente(id: number): Promise<{
        requisitos: {
            documentos: {
                id: number;
                creadoEn: Date;
                tipo: import("../generated/prisma/enums.js").TipoDocumento;
                observacion: string | null;
                nombreOriginal: string;
                mimeType: string;
                tamano: number;
                subidoPor: {
                    nombres: string;
                    apellidos: string;
                } | null;
            }[];
            tipo: import("../generated/prisma/enums.js").TipoDocumento;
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
    subirDeCliente(id: number, dto: SubirDocumentoDto, archivo?: Express.Multer.File): Promise<{
        id: number;
        creadoEn: Date;
        tipo: import("../generated/prisma/enums.js").TipoDocumento;
        observacion: string | null;
        nombreOriginal: string;
        mimeType: string;
        tamano: number;
        subidoPor: {
            nombres: string;
            apellidos: string;
        } | null;
    }>;
    deGarante(id: number): Promise<{
        requisitos: {
            documentos: {
                id: number;
                creadoEn: Date;
                tipo: import("../generated/prisma/enums.js").TipoDocumento;
                observacion: string | null;
                nombreOriginal: string;
                mimeType: string;
                tamano: number;
                subidoPor: {
                    nombres: string;
                    apellidos: string;
                } | null;
            }[];
            tipo: import("../generated/prisma/enums.js").TipoDocumento;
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
    subirDeGarante(id: number, dto: SubirDocumentoDto, archivo?: Express.Multer.File): Promise<{
        id: number;
        creadoEn: Date;
        tipo: import("../generated/prisma/enums.js").TipoDocumento;
        observacion: string | null;
        nombreOriginal: string;
        mimeType: string;
        tamano: number;
        subidoPor: {
            nombres: string;
            apellidos: string;
        } | null;
    }>;
    dePrestamo(id: number): Promise<{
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
    ver(id: number): Promise<StreamableFile>;
    eliminar(id: number): Promise<void>;
}
