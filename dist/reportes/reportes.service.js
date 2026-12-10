var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable, NotFoundException, } from '@nestjs/common';
import ExcelJS from 'exceljs';
import { dec, indiceMora, sumar, sumarMeses, } from '../calculos/index.js';
import { aFecha, aISO, hoyISO } from '../comun/util.js';
import { CobranzaService, } from '../cobranza/cobranza.service.js';
import { ConfiguracionService } from '../configuracion/configuracion.service.js';
import { PrestamosService } from '../prestamos/prestamos.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { bs, datos, encabezado, fecha, generarPdf, porcentaje, tabla, } from './pdf.js';
const NOMBRE_CATEGORIA = {
    VIGENTE: 'Vigente',
    VENCIDA: 'Vencida',
    EJECUCION: 'En ejecución',
    CASTIGO: 'En castigo',
};
const FRECUENCIA = {
    DIARIA: 'Día(s)',
    SEMANAL: 'Semana(s)',
    QUINCENAL: 'Quincena(s)',
    MENSUAL: 'Mes(es)',
    BIMESTRAL: 'Bimestre(s)',
    TRIMESTRAL: 'Trimestre(s)',
    CUATRIMESTRAL: 'Cuatrimestre(s)',
    SEMESTRAL: 'Semestre(s)',
    ANUAL: 'Año(s)',
};
const SISTEMA = {
    FRANCES: 'Cuota constante (francés)',
    ALEMAN: 'Cuota decreciente (alemán)',
    CRECIENTE: 'Cuota creciente',
};
const nombre = (c) => [c.nombres, c.apellidoPaterno, c.apellidoMaterno].filter(Boolean).join(' ');
let ReportesService = class ReportesService {
    prisma;
    config;
    cobranza;
    prestamos;
    constructor(prisma, config, cobranza, prestamos) {
        this.prisma = prisma;
        this.config = config;
        this.cobranza = cobranza;
        this.prestamos = prestamos;
    }
    async empresa() {
        const [nombreE, nit, direccion, telefono] = await Promise.all([
            this.config.parametro('empresa_nombre', 'ASCOMPANY S.R.L.'),
            this.config.parametro('empresa_nit', ''),
            this.config.parametro('empresa_direccion', ''),
            this.config.parametro('empresa_telefono', ''),
        ]);
        return { nombre: nombreE, nit, direccion, telefono };
    }
    async dashboard() {
        const hoy = hoyISO();
        const inicioMes = `${hoy.slice(0, 8)}01`;
        const inicioSerie = sumarMeses(inicioMes, -5);
        const cartera = await this.cobranza.cartera(hoy);
        const saldo = (filas) => sumar(filas.map((f) => f.saldoCapital));
        const carteraTotal = saldo(cartera);
        const enMora = cartera.filter((f) => f.categoria !== 'VIGENTE');
        const carteraMora = saldo(enMora);
        const porCategoria = ['VIGENTE', 'VENCIDA', 'EJECUCION', 'CASTIGO'].map((codigo) => {
            const filas = cartera.filter((f) => f.categoria === codigo);
            return {
                codigo,
                nombre: NOMBRE_CATEGORIA[codigo],
                cantidad: filas.length,
                saldo: saldo(filas).toFixed(2),
            };
        });
        const productos = [...new Set(cartera.map((f) => f.producto))];
        const porProducto = productos.map((p) => {
            const filas = cartera.filter((f) => f.producto === p);
            return {
                producto: p,
                cantidad: filas.length,
                saldo: saldo(filas).toFixed(2),
            };
        });
        const [cobrosMes, desembolsosMes, solicitudes, clientesActivos, vencenHoy, serieCobros, serieDesembolsos,] = await Promise.all([
            this.prisma.pago.aggregate({
                where: {
                    anulado: false,
                    fecha: { gte: aFecha(inicioMes), lte: aFecha(hoy) },
                },
                _sum: { montoTotal: true },
                _count: true,
            }),
            this.prisma.prestamo.aggregate({
                where: {
                    fechaDesembolso: { gte: aFecha(inicioMes), lte: aFecha(hoy) },
                    estado: { notIn: ['ANULADO', 'RECHAZADO'] },
                },
                _sum: { monto: true },
                _count: true,
            }),
            this.prisma.prestamo.groupBy({
                by: ['estado'],
                where: { estado: { in: ['SOLICITADO', 'APROBADO'] } },
                _count: true,
            }),
            this.prisma.cliente.count({
                where: {
                    prestamos: { some: { estado: { in: ['VIGENTE', 'REPROGRAMADO'] } } },
                },
            }),
            this.prisma.cuota.count({
                where: {
                    fechaVencimiento: aFecha(hoy),
                    estado: { in: ['PENDIENTE', 'PARCIAL'] },
                    prestamo: { estado: { in: ['VIGENTE', 'REPROGRAMADO'] } },
                },
            }),
            this.prisma.$queryRaw `
          SELECT to_char(fecha, 'YYYY-MM') AS mes, SUM(monto_total) AS total
          FROM pagos WHERE anulado = false AND fecha >= ${aFecha(inicioSerie)}
          GROUP BY 1 ORDER BY 1`,
            this.prisma.$queryRaw `
          SELECT to_char(fecha_desembolso, 'YYYY-MM') AS mes, SUM(monto) AS total, COUNT(*) AS cantidad
          FROM prestamos WHERE fecha_desembolso >= ${aFecha(inicioSerie)} AND estado NOT IN ('ANULADO', 'RECHAZADO')
          GROUP BY 1 ORDER BY 1`,
        ]);
        const meses = Array.from({ length: 6 }, (_, i) => sumarMeses(inicioSerie, i).slice(0, 7));
        const buscar = (lista, mes) => lista.find((x) => x.mes === mes);
        return {
            fechaCorte: hoy,
            carteraTotal: carteraTotal.toFixed(2),
            carteraMora: carteraMora.toFixed(2),
            indiceMora: indiceMora(carteraMora, carteraTotal).toFixed(2),
            prestamosActivos: cartera.length,
            prestamosConAtraso: cartera.filter((f) => f.cuotasVencidas > 0).length,
            clientesActivos,
            vencenHoy,
            moraPendiente: sumar(cartera.map((f) => f.moraPendiente)).toFixed(2),
            totalVencido: sumar(cartera.map((f) => f.totalVencido)).toFixed(2),
            cobrosMes: {
                total: (cobrosMes._sum.montoTotal ?? 0).toString(),
                cantidad: cobrosMes._count,
            },
            desembolsosMes: {
                total: (desembolsosMes._sum.monto ?? 0).toString(),
                cantidad: desembolsosMes._count,
            },
            solicitudesPendientes: Object.fromEntries(solicitudes.map((s) => [s.estado, s._count])),
            porCategoria,
            porProducto,
            serie: meses.map((mes) => ({
                mes,
                cobros: (buscar(serieCobros, mes)?.total ?? 0).toString(),
                desembolsos: (buscar(serieDesembolsos, mes)?.total ?? 0).toString(),
                cantidadDesembolsos: Number(buscar(serieDesembolsos, mes)?.cantidad ?? 0),
            })),
            mayoresAtrasos: [...cartera]
                .filter((f) => f.diasAtraso > 0)
                .sort((a, b) => b.diasAtraso - a.diasAtraso)
                .slice(0, 10),
        };
    }
    async pdfPlanPagos(prestamoId) {
        const p = await this.prestamos.obtener(prestamoId);
        if (!p.cuotas.length)
            throw new BadRequestException('El préstamo aún no fue desembolsado: no tiene plan de pagos definitivo');
        const vigentes = p.cuotas.filter((c) => c.estado !== 'REPROGRAMADA');
        const filas = [
            ['0', fecha(p.fechaDesembolso), bs(p.monto), '', '', '', '', ''],
            ...vigentes.map((c, i) => [
                String(i + 1),
                fecha(c.fechaVencimiento),
                bs(c.saldoCapital),
                bs(c.capital),
                bs(c.interes),
                bs(c.costoAdicional),
                { text: bs(c.total), bold: true, alignment: 'right' },
                c.estado === 'PAGADA'
                    ? 'Pagada'
                    : c.estado === 'PARCIAL'
                        ? 'Parcial'
                        : '',
            ]),
            [
                { text: 'TOTAL', bold: true, colSpan: 3 },
                '',
                '',
                {
                    text: bs(sumar(vigentes.map((c) => c.capital.toString()))),
                    bold: true,
                    alignment: 'right',
                },
                {
                    text: bs(sumar(vigentes.map((c) => c.interes.toString()))),
                    bold: true,
                    alignment: 'right',
                },
                {
                    text: bs(sumar(vigentes.map((c) => c.costoAdicional.toString()))),
                    bold: true,
                    alignment: 'right',
                },
                {
                    text: bs(sumar(vigentes.map((c) => c.total.toString()))),
                    bold: true,
                    alignment: 'right',
                },
                '',
            ],
        ];
        const contenido = [
            encabezado(await this.empresa(), p.numeroReprogramaciones
                ? 'PLAN DE PAGOS REPROGRAMADO'
                : 'PLAN DE PAGOS'),
            datos([
                ['Deudor(a):', nombre(p.cliente)],
                [
                    'C.I.:',
                    `${p.cliente.ci}${p.cliente.complemento ? `-${p.cliente.complemento}` : ''} ${p.cliente.expedido ?? ''}`,
                ],
                ['N° Crédito:', p.numero],
                ['Ejecutivo(a):', `${p.asesor.nombres} ${p.asesor.apellidos}`],
                ['Importe del préstamo:', `Bs ${bs(p.monto)}`],
                ['Producto:', p.producto.nombre],
                ['Tasa efectiva mensual:', porcentaje(p.tasaMensual, 4)],
                ['Tasa anual (TEM × 12):', porcentaje(p.tasaMensual.mul(12), 2)],
                ['Plazo:', `${p.numeroCuotas} ${FRECUENCIA[p.frecuencia]}`],
                ['Tipo de cuota:', SISTEMA[p.sistema]],
                ['Fecha de desembolso:', fecha(p.fechaDesembolso)],
                [
                    'Garante(s):',
                    p.garantes.map((g) => nombre(g.garante)).join(', ') || '—',
                ],
            ]),
            tabla([
                'Cuota',
                'Fecha',
                'Saldo',
                'Amortización',
                'Interés',
                'Costos y/o seguro',
                'Total cuota',
                'Obs.',
            ], filas, [30, 55, '*', '*', '*', '*', '*', 40], 2),
            {
                margin: [0, 10, 0, 0],
                table: {
                    widths: ['*', 'auto'],
                    body: [
                        [
                            { text: 'DETALLE DEL FINANCIAMIENTO', bold: true, colSpan: 2 },
                            '',
                        ],
                        ['Capital', `Bs ${bs(p.monto)}`],
                        ['Total interés', `Bs ${bs(p.totalInteres)}`],
                        ['Total costos y/o seguro', `Bs ${bs(p.totalCostos)}`],
                        [
                            { text: 'TOTAL A PAGAR', bold: true },
                            { text: `Bs ${bs(p.totalPagar)}`, bold: true },
                        ],
                    ],
                },
                layout: 'lightHorizontalLines',
                fontSize: 9,
            },
            {
                margin: [0, 50, 0, 0],
                columns: [
                    {
                        text: '______________________________\nFirma del deudor(a)',
                        alignment: 'center',
                        fontSize: 8,
                    },
                    {
                        text: '______________________________\nFirma del ejecutivo(a)',
                        alignment: 'center',
                        fontSize: 8,
                    },
                ],
            },
        ];
        return generarPdf(contenido, { titulo: `Plan de pagos ${p.numero}` });
    }
    async pdfEstadoCuenta(prestamoId, fechaCorte) {
        const p = await this.prestamos.obtener(prestamoId, fechaCorte);
        if (!p.resumen)
            throw new BadRequestException('El préstamo aún no fue desembolsado');
        const r = p.resumen;
        const vigentes = p.cuotas.filter((c) => c.estado !== 'REPROGRAMADA');
        const contenido = [
            encabezado(await this.empresa(), 'ESTADO DE CUENTA', `Al ${fecha(r.fechaCorte)}`),
            datos([
                ['Deudor(a):', nombre(p.cliente)],
                ['N° Crédito:', p.numero],
                ['Importe:', `Bs ${bs(p.monto)}`],
                ['Estado:', p.estado],
                ['Cuotas pagadas:', `${r.cuotasPagadas} de ${vigentes.length}`],
                ['Categoría:', NOMBRE_CATEGORIA[r.categoria]],
                ['Días de atraso:', String(r.diasAtrasoMaximo)],
                [
                    'Próxima cuota:',
                    r.proximaCuota
                        ? `N° ${r.proximaCuota.numero} — ${fecha(r.proximaCuota.fechaVencimiento)} — Bs ${bs(r.proximaCuota.total)}`
                        : '—',
                ],
            ]),
            { text: 'Resumen', style: 'seccion' },
            tabla([
                'Capital pendiente',
                'Interés pendiente',
                'Costos pendientes',
                'Mora',
                'Total vencido',
                'Saldo total',
            ], [
                [
                    r.capitalPendiente,
                    r.interesPendiente,
                    r.costoPendiente,
                    r.moraPendiente,
                    r.totalVencido,
                    r.totalPendiente,
                ].map(bs),
            ], undefined, 0),
            { text: 'Detalle de cuotas', style: 'seccion' },
            tabla([
                'N°',
                'Vencimiento',
                'Total cuota',
                'Pagado',
                'Mora',
                'Pendiente',
                'Días atraso',
                'Estado',
            ], vigentes.map((c) => [
                String(c.numero),
                fecha(c.fechaVencimiento),
                bs(c.total),
                bs(dec(c.capitalPagado.toString())
                    .plus(c.interesPagado.toString())
                    .plus(c.costoPagado.toString())
                    .plus(c.moraPagada.toString())),
                bs(c.moraPendiente),
                bs(c.totalPendiente),
                String(c.diasAtraso || ''),
                c.estado,
            ]), [25, 60, '*', '*', '*', '*', 45, 60], 2),
            { text: 'Pagos registrados', style: 'seccion' },
            p.pagos.filter((x) => !x.anulado).length
                ? tabla([
                    'Fecha',
                    'Recibo',
                    'Monto',
                    'Capital',
                    'Interés',
                    'Costos',
                    'Mora',
                ], p.pagos
                    .filter((x) => !x.anulado)
                    .map((x) => [
                    fecha(x.fecha),
                    x.numeroRecibo,
                    bs(x.montoTotal),
                    bs(x.aplicadoCapital),
                    bs(x.aplicadoInteres),
                    bs(x.aplicadoCosto),
                    bs(x.aplicadoMora),
                ]), undefined, 2)
                : { text: 'Sin pagos registrados.', italics: true, fontSize: 8 },
        ];
        return generarPdf(contenido, { titulo: `Estado de cuenta ${p.numero}` });
    }
    async pdfRecibo(pagoId) {
        const pago = await this.prisma.pago.findUnique({
            where: { id: pagoId },
            include: {
                prestamo: { include: { cliente: true } },
                detalles: { include: { cuota: true }, orderBy: { id: 'asc' } },
                registradoPor: true,
            },
        });
        if (!pago)
            throw new NotFoundException('Pago no encontrado');
        const contenido = [
            encabezado(await this.empresa(), 'RECIBO DE PAGO', `N° ${pago.numeroRecibo}${pago.anulado ? ' — ANULADO' : ''}`),
            datos([
                ['Cliente:', nombre(pago.prestamo.cliente)],
                ['C.I.:', pago.prestamo.cliente.ci],
                ['N° Crédito:', pago.prestamo.numero],
                ['Fecha de pago:', fecha(pago.fecha)],
                ['Forma de pago:', pago.metodo],
                ['Referencia:', pago.referencia ?? '—'],
            ]),
            tabla([
                'Cuota',
                'Vencimiento',
                'Capital',
                'Interés',
                'Costos',
                'Mora',
                'Subtotal',
            ], pago.detalles.map((d) => [
                String(d.cuota.numero),
                fecha(d.cuota.fechaVencimiento),
                bs(d.capital),
                bs(d.interes),
                bs(d.costo),
                bs(d.mora),
                bs(d.capital.plus(d.interes).plus(d.costo).plus(d.mora)),
            ]), undefined, 2),
            {
                text: `TOTAL PAGADO: Bs ${bs(pago.montoTotal)}`,
                bold: true,
                fontSize: 12,
                alignment: 'right',
                margin: [0, 10, 0, 0],
            },
            {
                text: `Saldo de capital después del pago: Bs ${bs(pago.prestamo.saldoCapital)}`,
                alignment: 'right',
                fontSize: 8,
            },
            pago.anulado
                ? {
                    text: `Anulado: ${pago.motivoAnulacion ?? ''}`,
                    color: '#b91c1c',
                    margin: [0, 8, 0, 0],
                }
                : '',
            {
                margin: [0, 50, 0, 0],
                columns: [
                    {
                        text: '______________________________\nRecibí conforme',
                        alignment: 'center',
                        fontSize: 8,
                    },
                    {
                        text: `______________________________\n${pago.registradoPor.nombres} ${pago.registradoPor.apellidos}\nCajero(a)`,
                        alignment: 'center',
                        fontSize: 8,
                    },
                ],
            },
        ];
        return generarPdf(contenido, { titulo: `Recibo ${pago.numeroRecibo}` });
    }
    async pdfCartera(soloMora) {
        const hoy = hoyISO();
        let filas = await this.cobranza.cartera(hoy);
        if (soloMora)
            filas = filas.filter((f) => f.cuotasVencidas > 0);
        filas.sort((a, b) => b.diasAtraso - a.diasAtraso);
        const contenido = [
            encabezado(await this.empresa(), soloMora ? 'REPORTE DE CARTERA EN MORA' : 'REPORTE DE CARTERA', `Al ${fecha(hoy)} — ${filas.length} préstamo(s)`),
            tabla([
                'N° Crédito',
                'Cliente',
                'C.I.',
                'Celular',
                'Asesor',
                'Saldo capital',
                'Cuotas venc.',
                'Días',
                'Categoría',
                'Mora',
                'Total vencido',
            ], [
                ...filas.map((f) => [
                    f.numero,
                    f.cliente,
                    f.ci,
                    f.celular ?? '',
                    f.asesor,
                    { text: bs(f.saldoCapital), alignment: 'right' },
                    { text: String(f.cuotasVencidas), alignment: 'right' },
                    { text: String(f.diasAtraso), alignment: 'right' },
                    NOMBRE_CATEGORIA[f.categoria],
                    { text: bs(f.moraPendiente), alignment: 'right' },
                    { text: bs(f.totalVencido), alignment: 'right' },
                ]),
                [
                    { text: 'TOTALES', bold: true, colSpan: 5 },
                    '',
                    '',
                    '',
                    '',
                    {
                        text: bs(sumar(filas.map((f) => f.saldoCapital))),
                        bold: true,
                        alignment: 'right',
                    },
                    '',
                    '',
                    '',
                    {
                        text: bs(sumar(filas.map((f) => f.moraPendiente))),
                        bold: true,
                        alignment: 'right',
                    },
                    {
                        text: bs(sumar(filas.map((f) => f.totalVencido))),
                        bold: true,
                        alignment: 'right',
                    },
                ],
            ], [70, '*', 45, 50, 70, 55, 35, 30, 50, 45, 55], 99),
        ];
        return generarPdf(contenido, {
            titulo: 'Reporte de cartera',
            horizontal: true,
        });
    }
    libro() {
        const wb = new ExcelJS.Workbook();
        wb.creator = 'Sistema de control financiero';
        wb.created = new Date();
        return wb;
    }
    hoja(wb, nombreHoja, columnas) {
        const ws = wb.addWorksheet(nombreHoja, {
            views: [{ state: 'frozen', ySplit: 1 }],
        });
        ws.columns = columnas.map((c) => ({
            header: c.header,
            key: c.key,
            width: c.width,
            style: c.dinero ? { numFmt: '#,##0.00' } : {},
        }));
        ws.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
        ws.getRow(1).fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF1D469C' },
        };
        ws.autoFilter = {
            from: { row: 1, column: 1 },
            to: { row: 1, column: columnas.length },
        };
        return ws;
    }
    async excelCartera(soloMora) {
        const hoy = hoyISO();
        let filas = await this.cobranza.cartera(hoy);
        if (soloMora)
            filas = filas.filter((f) => f.cuotasVencidas > 0);
        filas.sort((a, b) => b.diasAtraso - a.diasAtraso);
        const wb = this.libro();
        const ws = this.hoja(wb, soloMora ? 'Cartera en mora' : 'Cartera', [
            { header: 'N° Crédito', key: 'numero', width: 18 },
            { header: 'Cliente', key: 'cliente', width: 32 },
            { header: 'C.I.', key: 'ci', width: 12 },
            { header: 'Celular', key: 'celular', width: 12 },
            { header: 'Producto', key: 'producto', width: 22 },
            { header: 'Asesor', key: 'asesor', width: 24 },
            { header: 'Estado', key: 'estado', width: 13 },
            { header: 'Saldo capital', key: 'saldoCapital', width: 14, dinero: true },
            { header: 'Cuotas vencidas', key: 'cuotasVencidas', width: 10 },
            { header: 'Días de atraso', key: 'diasAtraso', width: 10 },
            { header: 'Categoría', key: 'categoria', width: 13 },
            {
                header: 'Capital vencido',
                key: 'capitalVencido',
                width: 14,
                dinero: true,
            },
            { header: 'Mora', key: 'moraPendiente', width: 12, dinero: true },
            { header: 'Total vencido', key: 'totalVencido', width: 14, dinero: true },
            { header: 'Saldo total', key: 'totalPendiente', width: 14, dinero: true },
        ]);
        for (const f of filas) {
            ws.addRow({
                ...f,
                categoria: NOMBRE_CATEGORIA[f.categoria],
                saldoCapital: Number(f.saldoCapital),
                capitalVencido: Number(f.capitalVencido),
                moraPendiente: Number(f.moraPendiente),
                totalVencido: Number(f.totalVencido),
                totalPendiente: Number(f.totalPendiente),
            });
        }
        return Buffer.from(await wb.xlsx.writeBuffer());
    }
    async excelPagos(desde, hasta) {
        const pagos = await this.prisma.pago.findMany({
            where: { fecha: { gte: aFecha(desde), lte: aFecha(hasta) } },
            orderBy: [{ fecha: 'asc' }, { id: 'asc' }],
            include: {
                prestamo: { include: { cliente: true } },
                registradoPor: true,
            },
        });
        const wb = this.libro();
        const ws = this.hoja(wb, 'Pagos', [
            { header: 'Fecha', key: 'fecha', width: 12 },
            { header: 'Recibo', key: 'recibo', width: 14 },
            { header: 'N° Crédito', key: 'numero', width: 18 },
            { header: 'Cliente', key: 'cliente', width: 32 },
            { header: 'C.I.', key: 'ci', width: 12 },
            { header: 'Monto', key: 'monto', width: 12, dinero: true },
            { header: 'Capital', key: 'capital', width: 12, dinero: true },
            { header: 'Interés', key: 'interes', width: 12, dinero: true },
            { header: 'Costos', key: 'costo', width: 12, dinero: true },
            { header: 'Mora', key: 'mora', width: 12, dinero: true },
            { header: 'Forma', key: 'metodo', width: 14 },
            { header: 'Registrado por', key: 'usuario', width: 24 },
            { header: 'Anulado', key: 'anulado', width: 9 },
        ]);
        for (const p of pagos) {
            ws.addRow({
                fecha: aISO(p.fecha),
                recibo: p.numeroRecibo,
                numero: p.prestamo.numero,
                cliente: nombre(p.prestamo.cliente),
                ci: p.prestamo.cliente.ci,
                monto: p.montoTotal.toNumber(),
                capital: p.aplicadoCapital.toNumber(),
                interes: p.aplicadoInteres.toNumber(),
                costo: p.aplicadoCosto.toNumber(),
                mora: p.aplicadoMora.toNumber(),
                metodo: p.metodo,
                usuario: `${p.registradoPor.nombres} ${p.registradoPor.apellidos}`,
                anulado: p.anulado ? 'SÍ' : '',
            });
        }
        const validos = pagos.filter((p) => !p.anulado);
        const total = ws.addRow({
            cliente: 'TOTAL (sin anulados)',
            monto: sumar(validos.map((p) => p.montoTotal.toString())).toNumber(),
            capital: sumar(validos.map((p) => p.aplicadoCapital.toString())).toNumber(),
            interes: sumar(validos.map((p) => p.aplicadoInteres.toString())).toNumber(),
            costo: sumar(validos.map((p) => p.aplicadoCosto.toString())).toNumber(),
            mora: sumar(validos.map((p) => p.aplicadoMora.toString())).toNumber(),
        });
        total.font = { bold: true };
        return Buffer.from(await wb.xlsx.writeBuffer());
    }
    async excelPrestamos(desde, hasta) {
        const prestamos = await this.prisma.prestamo.findMany({
            where: {
                fechaSolicitud: {
                    gte: desde ? aFecha(desde) : undefined,
                    lte: hasta
                        ? new Date(aFecha(hasta).getTime() + 86_400_000)
                        : undefined,
                },
            },
            orderBy: { fechaSolicitud: 'asc' },
            include: { cliente: true, producto: true, asesor: true },
        });
        const wb = this.libro();
        const ws = this.hoja(wb, 'Préstamos', [
            { header: 'N° Crédito', key: 'numero', width: 18 },
            { header: 'Fecha solicitud', key: 'solicitud', width: 13 },
            { header: 'Fecha desembolso', key: 'desembolso', width: 13 },
            { header: 'Cliente', key: 'cliente', width: 32 },
            { header: 'C.I.', key: 'ci', width: 12 },
            { header: 'Producto', key: 'producto', width: 22 },
            { header: 'Asesor', key: 'asesor', width: 24 },
            { header: 'Monto', key: 'monto', width: 12, dinero: true },
            { header: 'TEM', key: 'tem', width: 8 },
            { header: 'Cuotas', key: 'cuotas', width: 8 },
            { header: 'Frecuencia', key: 'frecuencia', width: 12 },
            { header: 'Total a pagar', key: 'total', width: 14, dinero: true },
            { header: 'Saldo capital', key: 'saldo', width: 14, dinero: true },
            { header: 'Estado', key: 'estado', width: 13 },
        ]);
        for (const p of prestamos) {
            ws.addRow({
                numero: p.numero,
                solicitud: p.fechaSolicitud.toISOString().slice(0, 10),
                desembolso: p.fechaDesembolso ? aISO(p.fechaDesembolso) : '',
                cliente: nombre(p.cliente),
                ci: p.cliente.ci,
                producto: p.producto.nombre,
                asesor: `${p.asesor.nombres} ${p.asesor.apellidos}`,
                monto: p.monto.toNumber(),
                tem: p.tasaMensual.toNumber(),
                cuotas: p.numeroCuotas,
                frecuencia: p.frecuencia,
                total: p.totalPagar.toNumber(),
                saldo: p.saldoCapital.toNumber(),
                estado: p.estado,
            });
        }
        ws.getColumn('tem').numFmt = '0.00%';
        return Buffer.from(await wb.xlsx.writeBuffer());
    }
};
ReportesService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        ConfiguracionService,
        CobranzaService,
        PrestamosService])
], ReportesService);
export { ReportesService };
//# sourceMappingURL=reportes.service.js.map