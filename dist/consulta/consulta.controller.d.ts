import { StreamableFile } from '@nestjs/common';
import { BitacoraService } from '../bitacora/bitacora.service.js';
import { PrestamosService } from '../prestamos/prestamos.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ReportesService } from '../reportes/reportes.service.js';
declare class ConsultaDto {
    ci: string;
    fechaNacimiento: string;
    numeroCredito: string;
}
export declare class ConsultaService {
    private readonly prisma;
    private readonly prestamos;
    private readonly bitacora;
    constructor(prisma: PrismaService, prestamos: PrestamosService, bitacora: BitacoraService);
    verificar(dto: ConsultaDto): Promise<number>;
    consultar(dto: ConsultaDto): Promise<{
        cliente: string;
        numero: string;
        producto: string;
        monto: import("@prisma/client-runtime-utils").Decimal;
        tasaMensual: import("@prisma/client-runtime-utils").Decimal;
        frecuencia: import("../generated/prisma/enums.js").Frecuencia;
        numeroCuotas: number;
        sistema: import("../generated/prisma/enums.js").SistemaAmortizacion;
        fechaDesembolso: string | null;
        estado: import("../generated/prisma/enums.js").EstadoPrestamo;
        totalPagar: import("@prisma/client-runtime-utils").Decimal;
        resumen: {
            capitalPendiente: string;
            interesPendiente: string;
            costoPendiente: string;
            moraPendiente: string;
            totalPendiente: string;
            totalVencido: string;
            capitalVencido: string;
            proximaCuota: {
                total: string;
                numero: number;
                fechaVencimiento: import("../calculos/tipos.js").FechaISO;
            } | null;
            fechaCorte: import("../calculos/tipos.js").FechaISO;
            cuotasPagadas: number;
            cuotasPendientes: number;
            cuotasVencidas: number;
            diasAtrasoMaximo: number;
            categoria: import("../calculos/mora.js").CodigoCartera;
        } | null;
        cuotas: {
            numero: number;
            fechaVencimiento: string;
            capital: import("@prisma/client-runtime-utils").Decimal;
            interes: import("@prisma/client-runtime-utils").Decimal;
            costoAdicional: import("@prisma/client-runtime-utils").Decimal;
            total: import("@prisma/client-runtime-utils").Decimal;
            estado: import("../generated/prisma/enums.js").EstadoCuota;
            diasAtraso: number;
            moraPendiente: string;
            totalPendiente: string;
        }[];
        pagos: {
            fecha: string;
            numeroRecibo: string;
            monto: import("@prisma/client-runtime-utils").Decimal;
            metodo: import("../generated/prisma/enums.js").MetodoPago;
        }[];
    }>;
}
export declare class ConsultaController {
    private readonly consulta;
    private readonly reportes;
    constructor(consulta: ConsultaService, reportes: ReportesService);
    consultar(dto: ConsultaDto): Promise<{
        cliente: string;
        numero: string;
        producto: string;
        monto: import("@prisma/client-runtime-utils").Decimal;
        tasaMensual: import("@prisma/client-runtime-utils").Decimal;
        frecuencia: import("../generated/prisma/enums.js").Frecuencia;
        numeroCuotas: number;
        sistema: import("../generated/prisma/enums.js").SistemaAmortizacion;
        fechaDesembolso: string | null;
        estado: import("../generated/prisma/enums.js").EstadoPrestamo;
        totalPagar: import("@prisma/client-runtime-utils").Decimal;
        resumen: {
            capitalPendiente: string;
            interesPendiente: string;
            costoPendiente: string;
            moraPendiente: string;
            totalPendiente: string;
            totalVencido: string;
            capitalVencido: string;
            proximaCuota: {
                total: string;
                numero: number;
                fechaVencimiento: import("../calculos/tipos.js").FechaISO;
            } | null;
            fechaCorte: import("../calculos/tipos.js").FechaISO;
            cuotasPagadas: number;
            cuotasPendientes: number;
            cuotasVencidas: number;
            diasAtrasoMaximo: number;
            categoria: import("../calculos/mora.js").CodigoCartera;
        } | null;
        cuotas: {
            numero: number;
            fechaVencimiento: string;
            capital: import("@prisma/client-runtime-utils").Decimal;
            interes: import("@prisma/client-runtime-utils").Decimal;
            costoAdicional: import("@prisma/client-runtime-utils").Decimal;
            total: import("@prisma/client-runtime-utils").Decimal;
            estado: import("../generated/prisma/enums.js").EstadoCuota;
            diasAtraso: number;
            moraPendiente: string;
            totalPendiente: string;
        }[];
        pagos: {
            fecha: string;
            numeroRecibo: string;
            monto: import("@prisma/client-runtime-utils").Decimal;
            metodo: import("../generated/prisma/enums.js").MetodoPago;
        }[];
    }>;
    planPagos(dto: ConsultaDto): Promise<StreamableFile>;
}
export {};
