import ExcelJS from 'exceljs';
import { type CodigoCartera, type FechaISO } from '../calculos/index.js';
import { CobranzaService, type FilaCartera } from '../cobranza/cobranza.service.js';
import { ConfiguracionService } from '../configuracion/configuracion.service.js';
import { PrestamosService } from '../prestamos/prestamos.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
export declare class ReportesService {
    private readonly prisma;
    private readonly config;
    private readonly cobranza;
    private readonly prestamos;
    constructor(prisma: PrismaService, config: ConfiguracionService, cobranza: CobranzaService, prestamos: PrestamosService);
    private empresa;
    dashboard(): Promise<{
        fechaCorte: string;
        carteraTotal: string;
        carteraMora: string;
        indiceMora: string;
        prestamosActivos: number;
        prestamosConAtraso: number;
        clientesActivos: number;
        vencenHoy: number;
        moraPendiente: string;
        totalVencido: string;
        cobrosMes: {
            total: string;
            cantidad: number;
        };
        desembolsosMes: {
            total: string;
            cantidad: number;
        };
        solicitudesPendientes: {
            [k: string]: number;
        };
        porCategoria: {
            codigo: CodigoCartera;
            nombre: string;
            cantidad: number;
            saldo: string;
        }[];
        porProducto: {
            producto: string;
            cantidad: number;
            saldo: string;
        }[];
        serie: {
            mes: string;
            cobros: string;
            desembolsos: string;
            cantidadDesembolsos: number;
        }[];
        mayoresAtrasos: FilaCartera[];
    }>;
    pdfPlanPagos(prestamoId: number): Promise<Buffer<ArrayBufferLike>>;
    pdfEstadoCuenta(prestamoId: number, fechaCorte?: FechaISO): Promise<Buffer<ArrayBufferLike>>;
    pdfRecibo(pagoId: number): Promise<Buffer<ArrayBufferLike>>;
    pdfCartera(soloMora: boolean): Promise<Buffer<ArrayBufferLike>>;
    private libro;
    private hoja;
    excelCartera(soloMora: boolean): Promise<Buffer<ExcelJS.Buffer>>;
    excelPagos(desde: FechaISO, hasta: FechaISO): Promise<Buffer<ExcelJS.Buffer>>;
    excelPrestamos(desde?: FechaISO, hasta?: FechaISO): Promise<Buffer<ExcelJS.Buffer>>;
}
