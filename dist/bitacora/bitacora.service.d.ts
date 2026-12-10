import { type PaginacionDto } from '../comun/util.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
export type AccionBitacora = 'CREAR' | 'ACTUALIZAR' | 'ELIMINAR' | 'LOGIN' | 'LOGIN_FALLIDO' | 'CAMBIAR_PASSWORD' | 'APROBAR' | 'RECHAZAR' | 'DESEMBOLSAR' | 'REPROGRAMAR' | 'ANULAR' | 'REGISTRAR_PAGO' | 'ANULAR_PAGO' | 'CONSULTA_CLIENTE' | 'CONSULTA_CLIENTE_FALLIDA';
type Cliente = Prisma.TransactionClient | PrismaService;
export declare class BitacoraService {
    private readonly prisma;
    private readonly log;
    constructor(prisma: PrismaService);
    registrar(accion: AccionBitacora, entidad: string, entidadId?: string | number | null, detalle?: Record<string, unknown>, tx?: Cliente, usuarioId?: number): Promise<void>;
    listar(f: PaginacionDto & {
        usuarioId?: number;
        entidad?: string;
        accion?: string;
        desde?: string;
        hasta?: string;
    }): Promise<{
        datos: {
            id: string;
            usuario: {
                username: string;
                nombres: string;
                apellidos: string;
            } | null;
            accion: string;
            entidad: string;
            entidadId: string | null;
            detalle: import("@prisma/client/runtime/client").JsonValue | null;
            ip: string | null;
            userAgent: string | null;
            fecha: Date;
            usuarioId: number | null;
        }[];
        total: number;
        pagina: number;
        porPagina: number;
        paginas: number;
    }>;
}
export {};
