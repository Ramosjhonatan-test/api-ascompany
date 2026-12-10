import { StreamableFile } from '@nestjs/common';
import { ReportesService } from './reportes.service.js';
declare class RangoDto {
    desde?: string;
    hasta?: string;
}
declare class FechaCorteDto {
    fechaCorte?: string;
}
export declare class ReportesController {
    private readonly reportes;
    constructor(reportes: ReportesService);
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
            codigo: import("../calculos/mora.js").CodigoCartera;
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
        mayoresAtrasos: import("../cobranza/cobranza.service.js").FilaCartera[];
    }>;
    planPagos(id: number): Promise<StreamableFile>;
    estadoCuenta(id: number, q: FechaCorteDto): Promise<StreamableFile>;
    recibo(id: number): Promise<StreamableFile>;
    carteraPdf(): Promise<StreamableFile>;
    moraPdf(): Promise<StreamableFile>;
    carteraXlsx(): Promise<StreamableFile>;
    moraXlsx(): Promise<StreamableFile>;
    pagosXlsx(q: RangoDto): Promise<StreamableFile>;
    prestamosXlsx(q: RangoDto): Promise<StreamableFile>;
}
export {};
