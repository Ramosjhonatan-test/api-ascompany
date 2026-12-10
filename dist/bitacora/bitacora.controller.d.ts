import { PaginacionDto } from '../comun/util.js';
import { BitacoraService } from './bitacora.service.js';
declare class FiltroBitacoraDto extends PaginacionDto {
    usuarioId?: number;
    entidad?: string;
    accion?: string;
    desde?: string;
    hasta?: string;
}
export declare class BitacoraController {
    private readonly bitacora;
    constructor(bitacora: BitacoraService);
    listar(filtro: FiltroBitacoraDto): Promise<{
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
