export function parseFecha(f) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f))
        throw new Error(`Fecha inválida: ${f}`);
    const d = new Date(`${f}T00:00:00Z`);
    if (Number.isNaN(d.getTime()) || formatFecha(d) !== f) {
        throw new Error(`Fecha inválida: ${f}`);
    }
    return d;
}
export function formatFecha(d) {
    return d.toISOString().slice(0, 10);
}
export function sumarDias(f, dias) {
    const d = parseFecha(f);
    d.setUTCDate(d.getUTCDate() + dias);
    return formatFecha(d);
}
export function sumarMeses(f, meses) {
    const d = parseFecha(f);
    const dia = d.getUTCDate();
    const destino = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + meses, 1));
    const ultimoDia = new Date(Date.UTC(destino.getUTCFullYear(), destino.getUTCMonth() + 1, 0)).getUTCDate();
    destino.setUTCDate(Math.min(dia, ultimoDia));
    return formatFecha(destino);
}
export function diferenciaDias(a, b) {
    return Math.round((parseFecha(b).getTime() - parseFecha(a).getTime()) / 86_400_000);
}
export function esHabil(f, feriados, noHabiles) {
    return !noHabiles.includes(parseFecha(f).getUTCDay()) && !feriados.has(f);
}
export function siguienteHabil(f, feriados, noHabiles) {
    let actual = f;
    for (let i = 0; i < 60 && !esHabil(actual, feriados, noHabiles); i++) {
        actual = sumarDias(actual, 1);
    }
    return actual;
}
const PASO = {
    DIARIA: { dias: 1 },
    SEMANAL: { dias: 7 },
    QUINCENAL: { dias: 14 },
    MENSUAL: { meses: 1 },
    BIMESTRAL: { meses: 2 },
    TRIMESTRAL: { meses: 3 },
    CUATRIMESTRAL: { meses: 4 },
    SEMESTRAL: { meses: 6 },
    ANUAL: { meses: 12 },
};
function avanzar(base, frecuencia, periodos) {
    const p = PASO[frecuencia];
    return p.meses
        ? sumarMeses(base, p.meses * periodos)
        : sumarDias(base, p.dias * periodos);
}
export function calcularFechasVencimiento(params) {
    const { fechaDesembolso, frecuencia, numeroCuotas, fechaPrimeraCuota } = params;
    const feriados = new Set(params.calendario?.feriados ?? []);
    const noHabiles = params.calendario?.diasNoHabiles ?? [0, 6];
    if (fechaPrimeraCuota &&
        diferenciaDias(fechaDesembolso, fechaPrimeraCuota) <= 0) {
        throw new Error('La primera cuota debe vencer después de la fecha de desembolso');
    }
    const fechas = [];
    for (let k = 1; k <= numeroCuotas; k++) {
        let f = frecuencia === 'DIARIA'
            ?
                sumarDias(k === 1
                    ? fechaPrimeraCuota
                        ? sumarDias(fechaPrimeraCuota, -1)
                        : fechaDesembolso
                    : fechas[k - 2], 1)
            : fechaPrimeraCuota
                ? avanzar(fechaPrimeraCuota, frecuencia, k - 1)
                : avanzar(fechaDesembolso, frecuencia, k);
        f = siguienteHabil(f, feriados, noHabiles);
        if (k > 1 && diferenciaDias(fechas[k - 2], f) <= 0) {
            f = siguienteHabil(sumarDias(fechas[k - 2], 1), feriados, noHabiles);
        }
        fechas.push(f);
    }
    return fechas;
}
//# sourceMappingURL=fechas.js.map