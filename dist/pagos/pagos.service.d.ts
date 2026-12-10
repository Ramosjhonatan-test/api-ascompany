import { BitacoraService } from '../bitacora/bitacora.service.js';
import { type FechaISO } from '../calculos/index.js';
import { EstadoCuentaService } from '../prestamos/estado-cuenta.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { FiltroPagosDto, RegistrarPagoDto } from './pagos.dto.js';
export declare class PagosService {
    private readonly prisma;
    private readonly bitacora;
    private readonly estadoCuenta;
    constructor(prisma: PrismaService, bitacora: BitacoraService, estadoCuenta: EstadoCuentaService);
    private validarFecha;
    simular(prestamoId: number, monto: number, fecha?: FechaISO): Promise<{
        totalPendiente: string;
        totalVencido: string;
        aplicado: {
            mora: string;
            interes: string;
            costo: string;
            capital: string;
        };
        detalle: {
            numero: number;
            mora: string;
            interes: string;
            costo: string;
            capital: string;
            cancelada: boolean;
        }[];
    }>;
    registrar(dto: RegistrarPagoDto): Promise<{
        fecha: string;
        detalles: {
            cuota: {
                fechaVencimiento: string;
                numero: number;
            };
            capital: import("@prisma/client-runtime-utils").Decimal;
            interes: import("@prisma/client-runtime-utils").Decimal;
            mora: import("@prisma/client-runtime-utils").Decimal;
            costo: import("@prisma/client-runtime-utils").Decimal;
            id: number;
            cuotaId: number;
            pagoId: number;
        }[];
        prestamo: {
            numero: string;
            cliente: {
                nombres: string;
                ci: string;
                apellidoPaterno: string | null;
                apellidoMaterno: string | null;
            };
            id: number;
            saldoCapital: import("@prisma/client-runtime-utils").Decimal;
            estado: import("../generated/prisma/enums.js").EstadoPrestamo;
        };
        registradoPor: {
            nombres: string;
            apellidos: string;
        };
        anuladoPor: {
            nombres: string;
            apellidos: string;
        } | null;
        id: number;
        creadoEn: Date;
        observaciones: string | null;
        prestamoId: number;
        referencia: string | null;
        registradoPorId: number;
        numeroRecibo: string;
        montoTotal: import("@prisma/client-runtime-utils").Decimal;
        aplicadoMora: import("@prisma/client-runtime-utils").Decimal;
        aplicadoInteres: import("@prisma/client-runtime-utils").Decimal;
        aplicadoCosto: import("@prisma/client-runtime-utils").Decimal;
        aplicadoCapital: import("@prisma/client-runtime-utils").Decimal;
        metodo: import("../generated/prisma/enums.js").MetodoPago;
        anulado: boolean;
        anuladoPorId: number | null;
        motivoAnulacion: string | null;
    }>;
    anular(id: number, motivo: string): Promise<{
        fecha: string;
        detalles: {
            cuota: {
                fechaVencimiento: string;
                numero: number;
            };
            capital: import("@prisma/client-runtime-utils").Decimal;
            interes: import("@prisma/client-runtime-utils").Decimal;
            mora: import("@prisma/client-runtime-utils").Decimal;
            costo: import("@prisma/client-runtime-utils").Decimal;
            id: number;
            cuotaId: number;
            pagoId: number;
        }[];
        prestamo: {
            numero: string;
            cliente: {
                nombres: string;
                ci: string;
                apellidoPaterno: string | null;
                apellidoMaterno: string | null;
            };
            id: number;
            saldoCapital: import("@prisma/client-runtime-utils").Decimal;
            estado: import("../generated/prisma/enums.js").EstadoPrestamo;
        };
        registradoPor: {
            nombres: string;
            apellidos: string;
        };
        anuladoPor: {
            nombres: string;
            apellidos: string;
        } | null;
        id: number;
        creadoEn: Date;
        observaciones: string | null;
        prestamoId: number;
        referencia: string | null;
        registradoPorId: number;
        numeroRecibo: string;
        montoTotal: import("@prisma/client-runtime-utils").Decimal;
        aplicadoMora: import("@prisma/client-runtime-utils").Decimal;
        aplicadoInteres: import("@prisma/client-runtime-utils").Decimal;
        aplicadoCosto: import("@prisma/client-runtime-utils").Decimal;
        aplicadoCapital: import("@prisma/client-runtime-utils").Decimal;
        metodo: import("../generated/prisma/enums.js").MetodoPago;
        anulado: boolean;
        anuladoPorId: number | null;
        motivoAnulacion: string | null;
    }>;
    listar(f: FiltroPagosDto): Promise<{
        totalMonto: string;
        datos: {
            fecha: string;
            prestamo: {
                numero: string;
                cliente: {
                    nombres: string;
                    ci: string;
                    apellidoPaterno: string | null;
                    apellidoMaterno: string | null;
                };
                id: number;
            };
            registradoPor: {
                nombres: string;
                apellidos: string;
            };
            id: number;
            creadoEn: Date;
            observaciones: string | null;
            prestamoId: number;
            referencia: string | null;
            registradoPorId: number;
            numeroRecibo: string;
            montoTotal: import("@prisma/client-runtime-utils").Decimal;
            aplicadoMora: import("@prisma/client-runtime-utils").Decimal;
            aplicadoInteres: import("@prisma/client-runtime-utils").Decimal;
            aplicadoCosto: import("@prisma/client-runtime-utils").Decimal;
            aplicadoCapital: import("@prisma/client-runtime-utils").Decimal;
            metodo: import("../generated/prisma/enums.js").MetodoPago;
            anulado: boolean;
            anuladoPorId: number | null;
            motivoAnulacion: string | null;
        }[];
        total: number;
        pagina: number;
        porPagina: number;
        paginas: number;
    }>;
    obtener(id: number): Promise<{
        fecha: string;
        detalles: {
            cuota: {
                fechaVencimiento: string;
                numero: number;
            };
            capital: import("@prisma/client-runtime-utils").Decimal;
            interes: import("@prisma/client-runtime-utils").Decimal;
            mora: import("@prisma/client-runtime-utils").Decimal;
            costo: import("@prisma/client-runtime-utils").Decimal;
            id: number;
            cuotaId: number;
            pagoId: number;
        }[];
        prestamo: {
            numero: string;
            cliente: {
                nombres: string;
                ci: string;
                apellidoPaterno: string | null;
                apellidoMaterno: string | null;
            };
            id: number;
            saldoCapital: import("@prisma/client-runtime-utils").Decimal;
            estado: import("../generated/prisma/enums.js").EstadoPrestamo;
        };
        registradoPor: {
            nombres: string;
            apellidos: string;
        };
        anuladoPor: {
            nombres: string;
            apellidos: string;
        } | null;
        id: number;
        creadoEn: Date;
        observaciones: string | null;
        prestamoId: number;
        referencia: string | null;
        registradoPorId: number;
        numeroRecibo: string;
        montoTotal: import("@prisma/client-runtime-utils").Decimal;
        aplicadoMora: import("@prisma/client-runtime-utils").Decimal;
        aplicadoInteres: import("@prisma/client-runtime-utils").Decimal;
        aplicadoCosto: import("@prisma/client-runtime-utils").Decimal;
        aplicadoCapital: import("@prisma/client-runtime-utils").Decimal;
        metodo: import("../generated/prisma/enums.js").MetodoPago;
        anulado: boolean;
        anuladoPorId: number | null;
        motivoAnulacion: string | null;
    }>;
}
