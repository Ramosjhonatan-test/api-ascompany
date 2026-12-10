export declare const TipoDocumento: {
    readonly CARNET: "CARNET";
    readonly FACTURA_LUZ: "FACTURA_LUZ";
    readonly FACTURA_AGUA: "FACTURA_AGUA";
    readonly CROQUIS_DOMICILIO: "CROQUIS_DOMICILIO";
    readonly CROQUIS_NEGOCIO: "CROQUIS_NEGOCIO";
    readonly PATENTE_PUESTO: "PATENTE_PUESTO";
    readonly RESPALDO_DEUDAS: "RESPALDO_DEUDAS";
    readonly TITULO_PROPIEDAD: "TITULO_PROPIEDAD";
    readonly OTRO: "OTRO";
};
export type TipoDocumento = (typeof TipoDocumento)[keyof typeof TipoDocumento];
export declare const Frecuencia: {
    readonly DIARIA: "DIARIA";
    readonly SEMANAL: "SEMANAL";
    readonly QUINCENAL: "QUINCENAL";
    readonly MENSUAL: "MENSUAL";
    readonly BIMESTRAL: "BIMESTRAL";
    readonly TRIMESTRAL: "TRIMESTRAL";
    readonly CUATRIMESTRAL: "CUATRIMESTRAL";
    readonly SEMESTRAL: "SEMESTRAL";
    readonly ANUAL: "ANUAL";
};
export type Frecuencia = (typeof Frecuencia)[keyof typeof Frecuencia];
export declare const SistemaAmortizacion: {
    readonly FRANCES: "FRANCES";
    readonly ALEMAN: "ALEMAN";
    readonly CRECIENTE: "CRECIENTE";
};
export type SistemaAmortizacion = (typeof SistemaAmortizacion)[keyof typeof SistemaAmortizacion];
export declare const EstadoPrestamo: {
    readonly SOLICITADO: "SOLICITADO";
    readonly APROBADO: "APROBADO";
    readonly RECHAZADO: "RECHAZADO";
    readonly VIGENTE: "VIGENTE";
    readonly CANCELADO: "CANCELADO";
    readonly REPROGRAMADO: "REPROGRAMADO";
    readonly CASTIGADO: "CASTIGADO";
    readonly ANULADO: "ANULADO";
};
export type EstadoPrestamo = (typeof EstadoPrestamo)[keyof typeof EstadoPrestamo];
export declare const EstadoCuota: {
    readonly PENDIENTE: "PENDIENTE";
    readonly PARCIAL: "PARCIAL";
    readonly PAGADA: "PAGADA";
    readonly REPROGRAMADA: "REPROGRAMADA";
};
export type EstadoCuota = (typeof EstadoCuota)[keyof typeof EstadoCuota];
export declare const MetodoPago: {
    readonly EFECTIVO: "EFECTIVO";
    readonly TRANSFERENCIA: "TRANSFERENCIA";
    readonly QR: "QR";
    readonly DEPOSITO: "DEPOSITO";
};
export type MetodoPago = (typeof MetodoPago)[keyof typeof MetodoPago];
export declare const TipoGestion: {
    readonly LLAMADA: "LLAMADA";
    readonly MENSAJE: "MENSAJE";
    readonly VISITA: "VISITA";
    readonly NOTIFICACION: "NOTIFICACION";
    readonly ACUERDO_PAGO: "ACUERDO_PAGO";
    readonly PROCESO_JUDICIAL: "PROCESO_JUDICIAL";
};
export type TipoGestion = (typeof TipoGestion)[keyof typeof TipoGestion];
export declare const ResultadoGestion: {
    readonly CONTACTADO: "CONTACTADO";
    readonly NO_CONTACTADO: "NO_CONTACTADO";
    readonly PROMESA_PAGO: "PROMESA_PAGO";
    readonly PAGO_REALIZADO: "PAGO_REALIZADO";
    readonly RENUENTE: "RENUENTE";
    readonly OTRO: "OTRO";
};
export type ResultadoGestion = (typeof ResultadoGestion)[keyof typeof ResultadoGestion];
