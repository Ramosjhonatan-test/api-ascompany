import type { CodigoCartera } from '../calculos/index.js';
import { PaginacionDto } from '../comun/util.js';
import { CobranzaService } from './cobranza.service.js';
declare const TIPOS: readonly ["LLAMADA", "MENSAJE", "VISITA", "NOTIFICACION", "ACUERDO_PAGO", "PROCESO_JUDICIAL"];
declare const RESULTADOS: readonly ["CONTACTADO", "NO_CONTACTADO", "PROMESA_PAGO", "PAGO_REALIZADO", "RENUENTE", "OTRO"];
declare class FiltroMoraDto {
    categoria?: CodigoCartera;
    asesorId?: number;
    buscar?: string;
    fechaCorte?: string;
}
declare class VencimientosDto {
    dias?: number;
}
declare class FiltroGestionesDto extends PaginacionDto {
    prestamoId?: number;
    usuarioId?: number;
}
declare class CrearGestionDto {
    prestamoId: number;
    cuotaId?: number;
    tipo: (typeof TIPOS)[number];
    resultado: (typeof RESULTADOS)[number];
    fechaCompromiso?: string;
    montoCompromiso?: number;
    observaciones?: string;
}
export declare class CobranzaController {
    private readonly cobranza;
    constructor(cobranza: CobranzaService);
    carteraMora(f: FiltroMoraDto): Promise<{
        fechaCorte: string;
        total: number;
        datos: import("./cobranza.service.js").FilaCartera[];
    }>;
    vencimientos(f: VencimientosDto): Promise<{
        cuotaId: number;
        numero: number;
        fechaVencimiento: string;
        total: string;
        pendiente: string;
        prestamoId: number;
        numeroPrestamo: string;
        cliente: string;
        ci: string;
        celular: string | null;
    }[]>;
    gestiones(f: FiltroGestionesDto): Promise<{
        datos: {
            fechaCompromiso: string | null;
            usuario: {
                nombres: string;
                apellidos: string;
            };
            prestamo: {
                numero: string;
                cliente: {
                    nombres: string;
                    apellidoPaterno: string | null;
                    apellidoMaterno: string | null;
                };
                id: number;
            };
            cuota: {
                numero: number;
            } | null;
            id: number;
            fecha: Date;
            usuarioId: number;
            tipo: import("../generated/prisma/enums.js").TipoGestion;
            observaciones: string | null;
            prestamoId: number;
            cuotaId: number | null;
            resultado: import("../generated/prisma/enums.js").ResultadoGestion;
            montoCompromiso: import("@prisma/client-runtime-utils").Decimal | null;
        }[];
        total: number;
        pagina: number;
        porPagina: number;
        paginas: number;
    }>;
    crearGestion(dto: CrearGestionDto): Promise<{
        id: number;
        fecha: Date;
        usuarioId: number;
        tipo: import("../generated/prisma/enums.js").TipoGestion;
        observaciones: string | null;
        prestamoId: number;
        cuotaId: number | null;
        resultado: import("../generated/prisma/enums.js").ResultadoGestion;
        fechaCompromiso: Date | null;
        montoCompromiso: import("@prisma/client-runtime-utils").Decimal | null;
    }>;
}
export {};
