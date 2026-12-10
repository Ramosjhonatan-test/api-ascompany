import { parseFecha } from './fechas.js';
export function generarNumeroCredito(fecha, correlativo, codigoProducto) {
    parseFecha(fecha);
    if (!Number.isInteger(correlativo) || correlativo < 1) {
        throw new Error('El correlativo debe ser un entero positivo');
    }
    const codigo = codigoProducto.trim().toUpperCase();
    if (!/^[A-Z]{1,10}$/.test(codigo))
        throw new Error('Código de producto inválido');
    return `${fecha.replaceAll('-', '')}-${String(correlativo).padStart(2, '0')}-${codigo}`;
}
//# sourceMappingURL=numero-credito.js.map