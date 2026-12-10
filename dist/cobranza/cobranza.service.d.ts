import { BitacoraService } from '../bitacora/bitacora.service.js';
import { type CodigoCartera, type FechaISO } from '../calculos/index.js';
import { type PaginacionDto } from '../comun/util.js';
import type { Prisma, ResultadoGestion, TipoGestion } from '../generated/prisma/client.js';
import { EstadoCuentaService } from '../prestamos/estado-cuenta.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
export interface FilaCartera {
    prestamoId: number;
    numero: string;
    cliente: string;
    ci: string;
    celular: string | null;
    asesor: string;
    producto: string;
    estado: string;
    saldoCapital: string;
    cuotasVencidas: number;
    diasAtraso: number;
    categoria: CodigoCartera;
    capitalVencido: string;
    moraPendiente: string;
    totalVencido: string;
    totalPendiente: string;
    ultimaGestion: {
        fecha: Date;
        tipo: TipoGestion;
        resultado: ResultadoGestion;
        fechaCompromiso: FechaISO | null;
    } | null;
}
export declare class CobranzaService {
    private readonly prisma;
    private readonly bitacora;
    private readonly estadoCuenta;
    constructor(prisma: PrismaService, bitacora: BitacoraService, estadoCuenta: EstadoCuentaService);
    cartera(fechaCorte?: FechaISO, filtro?: Prisma.PrestamoWhereInput): Promise<FilaCartera[]>;
    carteraEnMora(f: {
        categoria?: CodigoCartera;
        asesorId?: number;
        buscar?: string;
        fechaCorte?: FechaISO;
    }): Promise<{
        fechaCorte: string;
        total: number;
        datos: FilaCartera[];
    }>;
    vencimientosProximos(dias?: number): Promise<{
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
    listarGestiones(f: PaginacionDto & {
        prestamoId?: number;
        usuarioId?: number;
    }): Promise<{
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
            tipo: TipoGestion;
            observaciones: string | null;
            prestamoId: number;
            cuotaId: number | null;
            resultado: ResultadoGestion;
            montoCompromiso: import("@prisma/client-runtime-utils").Decimal | null;
        }[];
        total: number;
        pagina: number;
        porPagina: number;
        paginas: number;
    }>;
    crearGestion(dto: {
        prestamoId: number;
        cuotaId?: number;
        tipo: TipoGestion;
        resultado: ResultadoGestion;
        fechaCompromiso?: string;
        montoCompromiso?: number;
        observaciones?: string;
    }): Promise<{
        id: number;
        fecha: Date;
        usuarioId: number;
        tipo: TipoGestion;
        observaciones: string | null;
        prestamoId: number;
        cuotaId: number | null;
        resultado: ResultadoGestion;
        fechaCompromiso: Date | null;
        montoCompromiso: import("@prisma/client-runtime-utils").Decimal | null;
    }>;
}
