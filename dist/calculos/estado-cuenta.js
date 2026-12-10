import { CERO, dec, r2, sumar } from './dinero.js';
import { CATEGORIAS_CARTERA_DEFECTO, clasificarCartera, diasAtraso, interesPenal, TRAMOS_MORA_DEFECTO, } from './mora.js';
const noNegativo = (v) => (v.lt(0) ? CERO : v);
export function calcularEstadoCuenta(cuotas, fechaCorte, reglas = {}) {
    const tramos = reglas.tramos ?? TRAMOS_MORA_DEFECTO;
    const categorias = reglas.categorias ?? CATEGORIAS_CARTERA_DEFECTO;
    const cargoFijo = dec(reglas.cargoFijo ?? 0);
    const vigentes = [...cuotas]
        .filter((c) => c.estado !== 'REPROGRAMADA')
        .sort((a, b) => a.numero - b.numero);
    const detalle = vigentes.map((c) => {
        const capital = noNegativo(dec(c.capital).minus(c.capitalPagado));
        const interes = noNegativo(dec(c.interes).minus(c.interesPagado));
        const costo = noNegativo(dec(c.costoAdicional).minus(c.costoPagado));
        const debe = capital.plus(interes).plus(costo).gt(0);
        const dias = debe ? diasAtraso(c.fechaVencimiento, fechaCorte) : 0;
        let moraGenerada = CERO;
        if (dias > 0 && capital.gt(0)) {
            moraGenerada = interesPenal({
                base: capital,
                diasAtraso: dias,
                tramos,
                baseDias: reglas.baseDias,
            }).plus(cargoFijo);
        }
        const mora = r2(noNegativo(moraGenerada.minus(c.moraPagada)));
        return {
            id: c.id,
            numero: c.numero,
            fechaVencimiento: c.fechaVencimiento,
            estado: c.estado,
            diasAtraso: dias,
            vencida: dias > 0,
            moraGenerada,
            pendiente: {
                capital,
                interes,
                costo,
                mora,
                total: capital.plus(interes).plus(costo).plus(mora),
            },
        };
    });
    const pendientes = detalle.filter((c) => c.pendiente.total.gt(0));
    const vencidas = pendientes.filter((c) => c.vencida);
    const futuras = pendientes.filter((c) => !c.vencida);
    const diasMax = Math.max(0, ...vencidas.map((c) => c.diasAtraso));
    const suma = (lista, k) => sumar(lista.map((c) => c.pendiente[k]));
    return {
        cuotas: detalle,
        resumen: {
            fechaCorte,
            capitalPendiente: suma(pendientes, 'capital'),
            interesPendiente: suma(pendientes, 'interes'),
            costoPendiente: suma(pendientes, 'costo'),
            moraPendiente: suma(pendientes, 'mora'),
            totalPendiente: suma(pendientes, 'total'),
            totalVencido: suma(vencidas, 'total'),
            capitalVencido: suma(vencidas, 'capital'),
            cuotasPagadas: detalle.length - pendientes.length,
            cuotasPendientes: pendientes.length,
            cuotasVencidas: vencidas.length,
            diasAtrasoMaximo: diasMax,
            categoria: clasificarCartera(diasMax, categorias),
            proximaCuota: futuras[0]
                ? {
                    numero: futuras[0].numero,
                    fechaVencimiento: futuras[0].fechaVencimiento,
                    total: futuras[0].pendiente.total,
                }
                : null,
        },
    };
}
export function saldosParaPago(estado) {
    return estado
        .filter((c) => c.pendiente.total.gt(0))
        .map((c) => ({
        cuotaId: c.id,
        numero: c.numero,
        mora: c.pendiente.mora,
        interes: c.pendiente.interes,
        costo: c.pendiente.costo,
        capital: c.pendiente.capital,
    }));
}
//# sourceMappingURL=estado-cuenta.js.map