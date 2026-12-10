import { PaginacionDto } from '../comun/util.js';
export declare const METODOS_PAGO: readonly ["EFECTIVO", "TRANSFERENCIA", "QR", "DEPOSITO"];
export declare class RegistrarPagoDto {
    prestamoId: number;
    monto: number;
    fecha?: string;
    metodo?: (typeof METODOS_PAGO)[number];
    referencia?: string;
    observaciones?: string;
}
export declare class AnularPagoDto {
    motivo: string;
}
export declare class FiltroPagosDto extends PaginacionDto {
    prestamoId?: number;
    desde?: string;
    hasta?: string;
    metodo?: (typeof METODOS_PAGO)[number];
    registradoPorId?: number;
    incluirAnulados?: boolean;
}
export declare class SimularPagoDto {
    monto: number;
    fecha?: string;
}
