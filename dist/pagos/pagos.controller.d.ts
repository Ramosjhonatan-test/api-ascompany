import { AnularPagoDto, FiltroPagosDto, RegistrarPagoDto, SimularPagoDto } from './pagos.dto.js';
import { PagosService } from './pagos.service.js';
export declare class PagosController {
    private readonly pagos;
    constructor(pagos: PagosService);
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
    anular(id: number, dto: AnularPagoDto): Promise<{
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
    simular(id: number, dto: SimularPagoDto): Promise<{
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
}
