import { CERO, dec, r2, sumar } from './dinero.js';
import { calcularFechasVencimiento, } from './fechas.js';
import { tasaPorPeriodo } from './tasas.js';
export function cuotaFrancesa(monto, tasaPeriodo, n) {
    const P = dec(monto);
    const i = dec(tasaPeriodo);
    if (i.isZero())
        return P.div(n);
    return P.times(i).div(dec(1).minus(i.plus(1).pow(-n)));
}
function validar(d) {
    if (!dec(d.monto).gt(0))
        throw new Error('El monto debe ser mayor a cero');
    if (dec(d.tasaMensual).lt(0))
        throw new Error('La tasa no puede ser negativa');
    if (!Number.isInteger(d.numeroCuotas) || d.numeroCuotas < 1) {
        throw new Error('El número de cuotas debe ser un entero mayor a cero');
    }
    if (d.tasaAdicional !== undefined && dec(d.tasaAdicional).lt(0)) {
        throw new Error('La tasa adicional no puede ser negativa');
    }
    if (d.costoFijoTotal !== undefined && dec(d.costoFijoTotal).lt(0)) {
        throw new Error('El costo fijo no puede ser negativo');
    }
}
export function generarPlanPagos(d) {
    validar(d);
    const n = d.numeroCuotas;
    const P = r2(d.monto);
    const i = tasaPorPeriodo(d.tasaMensual, d.frecuencia);
    const fechas = calcularFechasVencimiento({
        fechaDesembolso: d.fechaDesembolso,
        frecuencia: d.frecuencia,
        numeroCuotas: n,
        fechaPrimeraCuota: d.fechaPrimeraCuota,
        calendario: d.calendario,
    });
    const cuotaFija = r2(cuotaFrancesa(P, i, n));
    const sumaDigitos = (n * (n + 1)) / 2;
    const filas = [];
    let saldo = P;
    for (let k = 1; k <= n; k++) {
        const interes = r2(saldo.times(i));
        let capital;
        if (k === n) {
            capital = saldo;
        }
        else if (d.sistema === 'FRANCES') {
            capital = cuotaFija.minus(interes);
        }
        else if (d.sistema === 'ALEMAN') {
            capital = r2(P.div(n));
        }
        else {
            capital = r2(P.times(k).div(sumaDigitos));
        }
        if (capital.lt(0))
            capital = CERO;
        if (capital.gt(saldo))
            capital = saldo;
        const saldoFinal = saldo.minus(capital);
        filas.push({
            numero: k,
            fechaVencimiento: fechas[k - 1],
            saldoInicial: saldo,
            capital,
            interes,
            saldoFinal,
        });
        saldo = saldoFinal;
    }
    const sumaSaldos = sumar(filas.map((f) => f.saldoInicial));
    const totalCostos = r2(dec(d.costoFijoTotal ?? 0).plus(dec(d.tasaAdicional ?? 0).times(sumaSaldos)));
    const costoCuota = r2(totalCostos.div(n));
    const costoUltima = totalCostos.minus(costoCuota.times(n - 1));
    const cuotas = filas.map((f) => {
        const costoAdicional = f.numero === n ? costoUltima : costoCuota;
        return {
            ...f,
            costoAdicional,
            total: f.capital.plus(f.interes).plus(costoAdicional),
        };
    });
    const totalInteres = sumar(cuotas.map((c) => c.interes));
    return {
        tasaPeriodo: i,
        cuotas,
        totalCapital: P,
        totalInteres,
        totalCostos,
        totalPagar: P.plus(totalInteres).plus(totalCostos),
    };
}
//# sourceMappingURL=plan-pagos.js.map