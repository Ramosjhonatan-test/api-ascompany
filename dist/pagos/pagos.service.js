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
import { BitacoraService } from '../bitacora/bitacora.service.js';
import { aplicarPago, dec, diferenciaDias, saldosParaPago, } from '../calculos/index.js';
import { contexto } from '../comun/contexto.js';
import { aFecha, aISO, hoyISO, negocio, paginar, resultadoPaginado, } from '../comun/util.js';
import { Prisma, } from '../generated/prisma/client.js';
import { EstadoCuentaService } from '../prestamos/estado-cuenta.service.js';
import { ESTADOS_ACTIVOS } from '../prestamos/prestamos.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
const f2 = (v) => v.toFixed(2);
function estadoCuota(c, debeMora = false) {
    const debe = dec(c.capital.toString())
        .minus(c.capitalPagado.toString())
        .plus(dec(c.interes.toString()).minus(c.interesPagado.toString()))
        .plus(dec(c.costoAdicional.toString()).minus(c.costoPagado.toString()));
    if (debe.lte(0) && !debeMora)
        return 'PAGADA';
    const pagado = dec(c.capitalPagado.toString())
        .plus(c.interesPagado.toString())
        .plus(c.costoPagado.toString())
        .plus(c.moraPagada.toString());
    return pagado.gt(0) ? 'PARCIAL' : 'PENDIENTE';
}
let PagosService = class PagosService {
    prisma;
    bitacora;
    estadoCuenta;
    constructor(prisma, bitacora, estadoCuenta) {
        this.prisma = prisma;
        this.bitacora = bitacora;
        this.estadoCuenta = estadoCuenta;
    }
    validarFecha(fecha, fechaDesembolso) {
        if (diferenciaDias(hoyISO(), fecha) > 0)
            throw new BadRequestException('La fecha de pago no puede ser futura');
        if (fechaDesembolso && diferenciaDias(aISO(fechaDesembolso), fecha) < 0) {
            throw new BadRequestException('La fecha de pago no puede ser anterior al desembolso');
        }
    }
    async simular(prestamoId, monto, fecha = hoyISO()) {
        const p = await this.prisma.prestamo.findUnique({
            where: { id: prestamoId },
            include: { cuotas: true },
        });
        if (!p)
            throw new NotFoundException('Préstamo no encontrado');
        if (!ESTADOS_ACTIVOS.includes(p.estado))
            throw new BadRequestException('El préstamo no tiene deuda vigente');
        this.validarFecha(fecha, p.fechaDesembolso);
        const { cuotas, resumen } = await this.estadoCuenta.calcular(p.cuotas, fecha);
        const r = negocio(() => aplicarPago(saldosParaPago(cuotas), monto));
        return {
            totalPendiente: f2(resumen.totalPendiente),
            totalVencido: f2(resumen.totalVencido),
            aplicado: {
                mora: f2(r.totalMora),
                interes: f2(r.totalInteres),
                costo: f2(r.totalCosto),
                capital: f2(r.totalCapital),
            },
            detalle: r.detalle.map((d) => ({
                numero: d.numero,
                mora: f2(d.mora),
                interes: f2(d.interes),
                costo: f2(d.costo),
                capital: f2(d.capital),
                cancelada: d.cancelada,
            })),
        };
    }
    async registrar(dto) {
        const usuario = contexto.actual().usuario;
        const fecha = dto.fecha ?? hoyISO();
        const reglas = await this.estadoCuenta.reglas();
        const pagoId = await this.prisma.$transaction(async (tx) => {
            await tx.$queryRaw `SELECT id FROM prestamos WHERE id = ${dto.prestamoId} FOR UPDATE`;
            const p = await tx.prestamo.findUnique({
                where: { id: dto.prestamoId },
                include: { cuotas: true },
            });
            if (!p)
                throw new NotFoundException('Préstamo no encontrado');
            if (!ESTADOS_ACTIVOS.includes(p.estado))
                throw new BadRequestException('El préstamo no tiene deuda vigente');
            this.validarFecha(fecha, p.fechaDesembolso);
            const { cuotas } = await this.estadoCuenta.calcular(p.cuotas, fecha, reglas);
            const reparto = negocio(() => aplicarPago(saldosParaPago(cuotas), dto.monto));
            const porId = new Map(p.cuotas.map((c) => [c.id, c]));
            const moraPorId = new Map(cuotas.map((c) => [c.id, c.pendiente.mora]));
            for (const d of reparto.detalle) {
                const c = porId.get(d.cuotaId);
                const nueva = {
                    capitalPagado: dec(c.capitalPagado.toString()).plus(d.capital),
                    interesPagado: dec(c.interesPagado.toString()).plus(d.interes),
                    costoPagado: dec(c.costoPagado.toString()).plus(d.costo),
                    moraPagada: dec(c.moraPagada.toString()).plus(d.mora),
                };
                const quedaMora = moraPorId.get(c.id).minus(d.mora).gt(0);
                const estado = estadoCuota({
                    ...c,
                    capitalPagado: new Prisma.Decimal(f2(nueva.capitalPagado)),
                    interesPagado: new Prisma.Decimal(f2(nueva.interesPagado)),
                    costoPagado: new Prisma.Decimal(f2(nueva.costoPagado)),
                    moraPagada: new Prisma.Decimal(f2(nueva.moraPagada)),
                }, quedaMora);
                await tx.cuota.update({
                    where: { id: c.id },
                    data: {
                        capitalPagado: f2(nueva.capitalPagado),
                        interesPagado: f2(nueva.interesPagado),
                        costoPagado: f2(nueva.costoPagado),
                        moraPagada: f2(nueva.moraPagada),
                        estado,
                        fechaPagoTotal: estado === 'PAGADA' ? aFecha(fecha) : null,
                    },
                });
                porId.set(c.id, { ...c, estado });
            }
            const pago = await tx.pago.create({
                data: {
                    numeroRecibo: `TMP-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                    prestamoId: p.id,
                    fecha: aFecha(fecha),
                    montoTotal: dto.monto,
                    aplicadoMora: f2(reparto.totalMora),
                    aplicadoInteres: f2(reparto.totalInteres),
                    aplicadoCosto: f2(reparto.totalCosto),
                    aplicadoCapital: f2(reparto.totalCapital),
                    metodo: dto.metodo ?? 'EFECTIVO',
                    referencia: dto.referencia,
                    observaciones: dto.observaciones,
                    registradoPorId: usuario.id,
                    detalles: {
                        create: reparto.detalle.map((d) => ({
                            cuotaId: d.cuotaId,
                            mora: f2(d.mora),
                            interes: f2(d.interes),
                            costo: f2(d.costo),
                            capital: f2(d.capital),
                        })),
                    },
                },
            });
            const numeroRecibo = `R${fecha.slice(0, 4)}-${String(pago.id).padStart(6, '0')}`;
            await tx.pago.update({ where: { id: pago.id }, data: { numeroRecibo } });
            const todasPagadas = [...porId.values()].every((c) => c.estado === 'PAGADA' || c.estado === 'REPROGRAMADA');
            await tx.prestamo.update({
                where: { id: p.id },
                data: {
                    saldoCapital: f2(dec(p.saldoCapital.toString()).minus(reparto.totalCapital)),
                    estado: todasPagadas ? 'CANCELADO' : p.estado,
                },
            });
            await this.bitacora.registrar('REGISTRAR_PAGO', 'Pago', pago.id, {
                prestamo: p.numero,
                numeroRecibo,
                monto: dto.monto,
                fecha,
                cancelado: todasPagadas,
            }, tx);
            return pago.id;
        });
        return this.obtener(pagoId);
    }
    async anular(id, motivo) {
        const usuario = contexto.actual().usuario;
        await this.prisma.$transaction(async (tx) => {
            const pago = await tx.pago.findUnique({
                where: { id },
                include: { detalles: true },
            });
            if (!pago)
                throw new NotFoundException('Pago no encontrado');
            await tx.$queryRaw `SELECT id FROM prestamos WHERE id = ${pago.prestamoId} FOR UPDATE`;
            if (pago.anulado)
                throw new BadRequestException('El pago ya está anulado');
            const ultimo = await tx.pago.findFirst({
                where: { prestamoId: pago.prestamoId, anulado: false },
                orderBy: { id: 'desc' },
            });
            if (ultimo?.id !== pago.id)
                throw new BadRequestException('Solo se puede anular el último pago del préstamo');
            for (const d of pago.detalles) {
                const c = await tx.cuota.findUniqueOrThrow({
                    where: { id: d.cuotaId },
                });
                const revertida = {
                    capitalPagado: new Prisma.Decimal(c.capitalPagado).minus(d.capital),
                    interesPagado: new Prisma.Decimal(c.interesPagado).minus(d.interes),
                    costoPagado: new Prisma.Decimal(c.costoPagado).minus(d.costo),
                    moraPagada: new Prisma.Decimal(c.moraPagada).minus(d.mora),
                };
                const estado = c.estado === 'REPROGRAMADA'
                    ? 'REPROGRAMADA'
                    : estadoCuota({ ...c, ...revertida }, true);
                await tx.cuota.update({
                    where: { id: c.id },
                    data: { ...revertida, estado, fechaPagoTotal: null },
                });
            }
            const p = await tx.prestamo.findUniqueOrThrow({
                where: { id: pago.prestamoId },
            });
            await tx.prestamo.update({
                where: { id: p.id },
                data: {
                    saldoCapital: new Prisma.Decimal(p.saldoCapital).plus(pago.aplicadoCapital),
                    estado: p.estado === 'CANCELADO'
                        ? p.numeroReprogramaciones > 0
                            ? 'REPROGRAMADO'
                            : 'VIGENTE'
                        : p.estado,
                },
            });
            await tx.pago.update({
                where: { id },
                data: {
                    anulado: true,
                    anuladoPorId: usuario.id,
                    motivoAnulacion: motivo,
                },
            });
            await this.bitacora.registrar('ANULAR_PAGO', 'Pago', id, { numeroRecibo: pago.numeroRecibo, motivo }, tx);
        });
        return this.obtener(id);
    }
    async listar(f) {
        const where = {
            prestamoId: f.prestamoId,
            metodo: f.metodo,
            registradoPorId: f.registradoPorId,
            anulado: f.incluirAnulados ? undefined : false,
            fecha: {
                gte: f.desde ? aFecha(f.desde) : undefined,
                lte: f.hasta ? aFecha(f.hasta) : undefined,
            },
            OR: f.buscar
                ? [
                    { numeroRecibo: { contains: f.buscar, mode: 'insensitive' } },
                    {
                        prestamo: { numero: { contains: f.buscar, mode: 'insensitive' } },
                    },
                    { prestamo: { cliente: { ci: { contains: f.buscar } } } },
                    {
                        prestamo: {
                            cliente: {
                                apellidoPaterno: { contains: f.buscar, mode: 'insensitive' },
                            },
                        },
                    },
                ]
                : undefined,
        };
        const [datos, total, suma] = await this.prisma.$transaction([
            this.prisma.pago.findMany({
                where,
                orderBy: [{ fecha: 'desc' }, { id: 'desc' }],
                ...paginar(f),
                include: {
                    prestamo: {
                        select: {
                            id: true,
                            numero: true,
                            cliente: {
                                select: {
                                    ci: true,
                                    nombres: true,
                                    apellidoPaterno: true,
                                    apellidoMaterno: true,
                                },
                            },
                        },
                    },
                    registradoPor: { select: { nombres: true, apellidos: true } },
                },
            }),
            this.prisma.pago.count({ where }),
            this.prisma.pago.aggregate({
                where: { ...where, anulado: false },
                _sum: { montoTotal: true },
            }),
        ]);
        return {
            ...resultadoPaginado(datos.map((p) => ({ ...p, fecha: aISO(p.fecha) })), total, f),
            totalMonto: (suma._sum.montoTotal ?? new Prisma.Decimal(0)).toFixed(2),
        };
    }
    async obtener(id) {
        const p = await this.prisma.pago.findUnique({
            where: { id },
            include: {
                prestamo: {
                    select: {
                        id: true,
                        numero: true,
                        saldoCapital: true,
                        estado: true,
                        cliente: {
                            select: {
                                ci: true,
                                nombres: true,
                                apellidoPaterno: true,
                                apellidoMaterno: true,
                            },
                        },
                    },
                },
                detalles: {
                    include: {
                        cuota: { select: { numero: true, fechaVencimiento: true } },
                    },
                    orderBy: { id: 'asc' },
                },
                registradoPor: { select: { nombres: true, apellidos: true } },
                anuladoPor: { select: { nombres: true, apellidos: true } },
            },
        });
        if (!p)
            throw new NotFoundException('Pago no encontrado');
        return {
            ...p,
            fecha: aISO(p.fecha),
            detalles: p.detalles.map((d) => ({
                ...d,
                cuota: { ...d.cuota, fechaVencimiento: aISO(d.cuota.fechaVencimiento) },
            })),
        };
    }
};
PagosService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        BitacoraService,
        EstadoCuentaService])
], PagosService);
export { PagosService };
//# sourceMappingURL=pagos.service.js.map