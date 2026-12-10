var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { BitacoraService } from '../bitacora/bitacora.service.js';
import { dec, diferenciaDias, generarNumeroCredito, generarPlanPagos, sumar, superaCapacidad, } from '../calculos/index.js';
import { contexto } from '../comun/contexto.js';
import { aFecha, aISO, hoyISO, negocio, paginar, resultadoPaginado, } from '../comun/util.js';
import { ConfiguracionService } from '../configuracion/configuracion.service.js';
import { DocumentosService } from '../documentos/documentos.service.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { EstadoCuentaService } from './estado-cuenta.service.js';
export const ESTADOS_ACTIVOS = ['VIGENTE', 'REPROGRAMADO'];
const f2 = (v) => v.toFixed(2);
export function serializarPlan(plan) {
    return {
        tasaPeriodo: plan.tasaPeriodo.toString(),
        totalCapital: f2(plan.totalCapital),
        totalInteres: f2(plan.totalInteres),
        totalCostos: f2(plan.totalCostos),
        totalPagar: f2(plan.totalPagar),
        cuotas: plan.cuotas.map((c) => ({
            numero: c.numero,
            fechaVencimiento: c.fechaVencimiento,
            saldoInicial: f2(c.saldoInicial),
            capital: f2(c.capital),
            interes: f2(c.interes),
            costoAdicional: f2(c.costoAdicional),
            total: f2(c.total),
            saldoFinal: f2(c.saldoFinal),
        })),
    };
}
let PrestamosService = class PrestamosService {
    prisma;
    bitacora;
    config;
    estadoCuenta;
    documentos;
    constructor(prisma, bitacora, config, estadoCuenta, documentos) {
        this.prisma = prisma;
        this.bitacora = bitacora;
        this.config = config;
        this.estadoCuenta = estadoCuenta;
        this.documentos = documentos;
    }
    async plan(c, fechaDesembolso, fechaPrimeraCuota) {
        const datos = {
            monto: c.monto,
            tasaMensual: c.tasaMensual,
            frecuencia: c.frecuencia,
            numeroCuotas: c.numeroCuotas,
            sistema: c.sistema,
            tasaAdicional: c.tasaAdicional ?? 0,
            costoFijoTotal: c.costoFijoTotal ?? 0,
            fechaDesembolso,
            fechaPrimeraCuota,
            calendario: await this.config.calendario(),
        };
        return negocio(() => generarPlanPagos(datos));
    }
    async advertencias(plan, evaluacionId) {
        const lista = [];
        if (evaluacionId) {
            const ev = await this.prisma.evaluacionCrediticia.findUnique({
                where: { id: evaluacionId },
            });
            const mayor = plan.cuotas.reduce((m, c) => (c.total.gt(m) ? c.total : m), dec(0));
            if (ev && superaCapacidad(mayor, ev.capacidadPago.toString())) {
                lista.push(`La cuota más alta (Bs ${mayor.toFixed(2)}) supera la capacidad de pago evaluada (Bs ${ev.capacidadPago.toFixed(2)}).`);
            }
        }
        return lista;
    }
    async simular(dto) {
        const plan = await this.plan(dto, dto.fechaDesembolso ?? hoyISO(), dto.fechaPrimeraCuota);
        return {
            ...serializarPlan(plan),
            advertencias: await this.advertencias(plan, dto.evaluacionId),
        };
    }
    async crear(dto) {
        const usuario = contexto.actual().usuario;
        const [cliente, producto] = await Promise.all([
            this.prisma.cliente.findUnique({ where: { id: dto.clienteId } }),
            this.prisma.producto.findUnique({ where: { id: dto.productoId } }),
        ]);
        if (!cliente || !cliente.activo)
            throw new BadRequestException('El cliente no existe o está inactivo');
        if (!producto || !producto.activo)
            throw new BadRequestException('El producto no existe o está inactivo');
        this.validarProducto(producto, dto);
        if (dto.evaluacionId) {
            const ev = await this.prisma.evaluacionCrediticia.findUnique({
                where: { id: dto.evaluacionId },
            });
            if (!ev || ev.clienteId !== cliente.id)
                throw new BadRequestException('La evaluación no corresponde al cliente');
        }
        const garanteIds = dto.garantes?.map((g) => g.garanteId) ?? [];
        if (garanteIds.length) {
            const garantes = await this.prisma.garante.findMany({
                where: { id: { in: garanteIds }, activo: true },
            });
            if (garantes.length !== garanteIds.length)
                throw new BadRequestException('Algún garante no existe o está inactivo');
            if (garantes.some((g) => g.ci === cliente.ci))
                throw new BadRequestException('El cliente no puede ser su propio garante');
        }
        const asesorId = dto.asesorId ?? usuario.id;
        if (!(await this.prisma.usuario.count({
            where: { id: asesorId, activo: true },
        }))) {
            throw new BadRequestException('El asesor no existe o está inactivo');
        }
        const plan = await this.plan(dto, hoyISO());
        for (let intento = 0; intento < 5; intento++) {
            const numero = await this.siguienteNumero(producto.codigo);
            try {
                const p = await this.prisma.$transaction(async (tx) => {
                    const creado = await tx.prestamo.create({
                        data: {
                            numero,
                            clienteId: cliente.id,
                            productoId: producto.id,
                            evaluacionId: dto.evaluacionId,
                            asesorId,
                            monto: dto.monto,
                            tasaMensual: dto.tasaMensual,
                            tasaAdicional: dto.tasaAdicional ?? 0,
                            costoFijoTotal: dto.costoFijoTotal ?? 0,
                            frecuencia: dto.frecuencia,
                            numeroCuotas: dto.numeroCuotas,
                            sistema: dto.sistema,
                            destino: dto.destino,
                            observaciones: dto.observaciones,
                            totalInteres: f2(plan.totalInteres),
                            totalCostos: f2(plan.totalCostos),
                            totalPagar: f2(plan.totalPagar),
                            saldoCapital: 0,
                            garantes: {
                                create: dto.garantes?.map((g) => ({
                                    garanteId: g.garanteId,
                                    relacion: g.relacion,
                                })),
                            },
                        },
                    });
                    await this.bitacora.registrar('CREAR', 'Prestamo', creado.id, { numero, monto: dto.monto }, tx);
                    return creado;
                });
                return {
                    ...(await this.obtener(p.id)),
                    advertencias: await this.advertencias(plan, dto.evaluacionId),
                };
            }
            catch (e) {
                if (e instanceof Prisma.PrismaClientKnownRequestError &&
                    e.code === 'P2002')
                    continue;
                throw e;
            }
        }
        throw new ConflictException('No se pudo generar el número de crédito, intente nuevamente');
    }
    validarProducto(p, c) {
        if (p.montoMinimo && dec(c.monto).lt(p.montoMinimo.toString())) {
            throw new BadRequestException(`El monto mínimo para ${p.nombre} es Bs ${p.montoMinimo.toFixed(2)}`);
        }
        if (p.montoMaximo && dec(c.monto).gt(p.montoMaximo.toString())) {
            throw new BadRequestException(`El monto máximo para ${p.nombre} es Bs ${p.montoMaximo.toFixed(2)}`);
        }
        if (p.plazoMinimo && c.numeroCuotas < p.plazoMinimo) {
            throw new BadRequestException(`El plazo mínimo para ${p.nombre} es ${p.plazoMinimo} cuotas`);
        }
        if (p.plazoMaximo && c.numeroCuotas > p.plazoMaximo) {
            throw new BadRequestException(`El plazo máximo para ${p.nombre} es ${p.plazoMaximo} cuotas`);
        }
    }
    async siguienteNumero(codigoProducto) {
        const hoy = hoyISO();
        const prefijo = hoy.replaceAll('-', '');
        const delDia = await this.prisma.prestamo.findMany({
            where: { numero: { startsWith: `${prefijo}-` } },
            select: { numero: true },
        });
        const max = Math.max(0, ...delDia.map((p) => Number(p.numero.split('-')[1]) || 0));
        return generarNumeroCredito(hoy, max + 1, codigoProducto);
    }
    async listar(f) {
        const palabras = f.buscar?.trim().split(/\s+/).slice(0, 4) ?? [];
        const where = {
            estado: f.estado?.length ? { in: f.estado } : undefined,
            clienteId: f.clienteId,
            asesorId: f.asesorId,
            productoId: f.productoId,
            AND: palabras.map((p) => ({
                OR: [
                    { numero: { contains: p, mode: 'insensitive' } },
                    { cliente: { ci: { contains: p } } },
                    {
                        cliente: { nombres: { contains: p, mode: 'insensitive' } },
                    },
                    {
                        cliente: {
                            apellidoPaterno: { contains: p, mode: 'insensitive' },
                        },
                    },
                    {
                        cliente: {
                            apellidoMaterno: { contains: p, mode: 'insensitive' },
                        },
                    },
                ],
            })),
        };
        const [datos, total] = await this.prisma.$transaction([
            this.prisma.prestamo.findMany({
                where,
                orderBy: { fechaSolicitud: 'desc' },
                ...paginar(f),
                include: {
                    cliente: {
                        select: {
                            id: true,
                            ci: true,
                            nombres: true,
                            apellidoPaterno: true,
                            apellidoMaterno: true,
                        },
                    },
                    producto: { select: { codigo: true, nombre: true } },
                    asesor: { select: { nombres: true, apellidos: true } },
                },
            }),
            this.prisma.prestamo.count({ where }),
        ]);
        return resultadoPaginado(datos, total, f);
    }
    async obtener(id, fechaCorte) {
        const p = await this.prisma.prestamo.findUnique({
            where: { id },
            include: {
                cliente: true,
                producto: true,
                evaluacion: true,
                asesor: { select: { id: true, nombres: true, apellidos: true } },
                aprobadoPor: { select: { id: true, nombres: true, apellidos: true } },
                garantes: { include: { garante: true } },
                cuotas: { orderBy: { numero: 'asc' } },
                pagos: {
                    orderBy: [{ fecha: 'desc' }, { id: 'desc' }],
                    include: {
                        registradoPor: { select: { nombres: true, apellidos: true } },
                    },
                },
                gestiones: {
                    orderBy: { fecha: 'desc' },
                    include: { usuario: { select: { nombres: true, apellidos: true } } },
                },
            },
        });
        if (!p)
            throw new NotFoundException('Préstamo no encontrado');
        const estado = p.cuotas.length
            ? await this.estadoCuenta.calcular(p.cuotas, fechaCorte ?? hoyISO())
            : null;
        const porCuota = new Map(estado?.cuotas.map((c) => [c.id, c]));
        return {
            ...p,
            cuotas: p.cuotas.map((c) => {
                const e = porCuota.get(c.id);
                return {
                    ...c,
                    fechaVencimiento: aISO(c.fechaVencimiento),
                    diasAtraso: e?.diasAtraso ?? 0,
                    moraPendiente: e ? f2(e.pendiente.mora) : '0.00',
                    totalPendiente: e ? f2(e.pendiente.total) : '0.00',
                };
            }),
            resumen: estado ? serializarResumen(estado.resumen) : null,
        };
    }
    async cambiarEstado(id, desde, hacia, data, accion, detalle) {
        const r = await this.prisma.$transaction(async (tx) => {
            const res = await tx.prestamo.updateMany({
                where: { id, estado: { in: desde } },
                data: { ...data, estado: hacia },
            });
            if (res.count === 0)
                return false;
            await this.bitacora.registrar(accion, 'Prestamo', id, detalle, tx);
            return true;
        });
        if (!r) {
            const p = await this.prisma.prestamo.findUnique({
                where: { id },
                select: { estado: true },
            });
            if (!p)
                throw new NotFoundException('Préstamo no encontrado');
            throw new BadRequestException(`No se puede pasar de ${p.estado} a ${hacia}`);
        }
        return this.obtener(id);
    }
    async aprobar(id, observaciones) {
        const usuario = contexto.actual().usuario;
        if (await this.documentos.exigido()) {
            const e = await this.documentos.expedientePrestamo(id);
            if (!e.completo) {
                const faltan = [
                    ...e.cliente.faltantes.map((f) => `${f} (cliente)`),
                    ...e.garantes.flatMap((g) => g.faltantes.map((f) => `${f} (garante ${g.nombres})`)),
                ];
                throw new BadRequestException(`Expediente incompleto. Falta: ${faltan.join(', ')}`);
            }
        }
        return this.cambiarEstado(id, ['SOLICITADO'], 'APROBADO', {
            fechaAprobacion: new Date(),
            aprobadoPorId: usuario.id,
            ...(observaciones ? { observaciones } : {}),
        }, 'APROBAR', { observaciones });
    }
    rechazar(id, motivo) {
        return this.cambiarEstado(id, ['SOLICITADO', 'APROBADO'], 'RECHAZADO', { observaciones: `Rechazado: ${motivo}` }, 'RECHAZAR', { motivo });
    }
    anular(id, motivo) {
        return this.cambiarEstado(id, ['SOLICITADO', 'APROBADO'], 'ANULADO', { observaciones: `Anulado: ${motivo}` }, 'ANULAR', { motivo });
    }
    async desembolsar(id, dto) {
        if (diferenciaDias(hoyISO(), dto.fechaDesembolso) > 0) {
            throw new BadRequestException('La fecha de desembolso no puede ser futura');
        }
        const p = await this.prisma.prestamo.findUnique({ where: { id } });
        if (!p)
            throw new NotFoundException('Préstamo no encontrado');
        if (p.estado !== 'APROBADO')
            throw new BadRequestException('Solo se desembolsan préstamos aprobados');
        const plan = await this.plan({
            monto: p.monto.toNumber(),
            tasaMensual: p.tasaMensual.toNumber(),
            tasaAdicional: p.tasaAdicional.toNumber(),
            costoFijoTotal: p.costoFijoTotal.toNumber(),
            frecuencia: p.frecuencia,
            numeroCuotas: p.numeroCuotas,
            sistema: p.sistema,
        }, dto.fechaDesembolso, dto.fechaPrimeraCuota);
        await this.prisma.$transaction(async (tx) => {
            const res = await tx.prestamo.updateMany({
                where: { id, estado: 'APROBADO' },
                data: {
                    estado: 'VIGENTE',
                    fechaDesembolso: aFecha(dto.fechaDesembolso),
                    fechaPrimeraCuota: aFecha(plan.cuotas[0].fechaVencimiento),
                    totalInteres: f2(plan.totalInteres),
                    totalCostos: f2(plan.totalCostos),
                    totalPagar: f2(plan.totalPagar),
                    saldoCapital: f2(plan.totalCapital),
                },
            });
            if (res.count === 0)
                throw new ConflictException('El préstamo ya fue desembolsado');
            await tx.cuota.createMany({
                data: plan.cuotas.map((c) => this.datosCuota(id, c)),
            });
            await this.bitacora.registrar('DESEMBOLSAR', 'Prestamo', id, { fechaDesembolso: dto.fechaDesembolso, cuotas: plan.cuotas.length }, tx);
        });
        return this.obtener(id);
    }
    datosCuota(prestamoId, c, numero = c.numero) {
        return {
            prestamoId,
            numero,
            fechaVencimiento: aFecha(c.fechaVencimiento),
            capital: f2(c.capital),
            interes: f2(c.interes),
            costoAdicional: f2(c.costoAdicional),
            total: f2(c.total),
            saldoCapital: f2(c.saldoFinal),
        };
    }
    async reprogramar(id, dto) {
        const p = await this.prisma.prestamo.findUnique({
            where: { id },
            include: { cuotas: true },
        });
        if (!p)
            throw new NotFoundException('Préstamo no encontrado');
        if (!ESTADOS_ACTIVOS.includes(p.estado))
            throw new BadRequestException('Solo se reprograman préstamos vigentes');
        const hoy = hoyISO();
        const { cuotas: estado, resumen } = await this.estadoCuenta.calcular(p.cuotas, hoy);
        if (resumen.totalPendiente.lte(0))
            throw new BadRequestException('El préstamo no tiene saldo pendiente');
        const nuevoCapital = dto.capitalizarPendientes
            ? resumen.capitalPendiente.plus(resumen.totalVencido.minus(resumen.capitalVencido))
            : resumen.capitalPendiente;
        if (nuevoCapital.lte(0))
            throw new BadRequestException('No hay capital pendiente para reprogramar');
        const plan = await this.plan({
            monto: nuevoCapital.toNumber(),
            tasaMensual: dto.tasaMensual ?? p.tasaMensual.toNumber(),
            tasaAdicional: p.tasaAdicional.toNumber(),
            costoFijoTotal: 0,
            frecuencia: dto.frecuencia ?? p.frecuencia,
            numeroCuotas: dto.numeroCuotas,
            sistema: dto.sistema ?? p.sistema,
        }, hoy, dto.fechaPrimeraCuota);
        const conSaldo = estado
            .filter((c) => c.pendiente.total.gt(0))
            .map((c) => c.id);
        const ultimoNumero = Math.max(...p.cuotas.map((c) => c.numero));
        await this.prisma.$transaction(async (tx) => {
            await tx.$queryRaw `SELECT id FROM prestamos WHERE id = ${id} FOR UPDATE`;
            await tx.cuota.updateMany({
                where: { id: { in: conSaldo } },
                data: { estado: 'REPROGRAMADA' },
            });
            await tx.cuota.createMany({
                data: plan.cuotas.map((c) => this.datosCuota(id, c, ultimoNumero + c.numero)),
            });
            const todas = await tx.cuota.findMany({ where: { prestamoId: id } });
            const totales = totalesPrestamo(todas);
            await tx.prestamo.update({
                where: { id },
                data: {
                    estado: 'REPROGRAMADO',
                    numeroReprogramaciones: { increment: 1 },
                    saldoCapital: f2(nuevoCapital),
                    ...totales,
                    observaciones: [p.observaciones, `Reprogramado ${hoy}: ${dto.motivo}`]
                        .filter(Boolean)
                        .join('\n'),
                },
            });
            await this.bitacora.registrar('REPROGRAMAR', 'Prestamo', id, {
                motivo: dto.motivo,
                capitalAnterior: f2(resumen.capitalPendiente),
                nuevoCapital: f2(nuevoCapital),
                cuotasReprogramadas: conSaldo.length,
                nuevasCuotas: plan.cuotas.length,
            }, tx);
        });
        return this.obtener(id);
    }
};
PrestamosService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        BitacoraService,
        ConfiguracionService,
        EstadoCuentaService,
        DocumentosService])
], PrestamosService);
export { PrestamosService };
export function totalesPrestamo(cuotas) {
    const vig = cuotas.filter((c) => c.estado !== 'REPROGRAMADA');
    const rep = cuotas.filter((c) => c.estado === 'REPROGRAMADA');
    const s = (lista, k) => sumar(lista.map((c) => c[k].toString()));
    const interes = s(vig, 'interes').plus(s(rep, 'interesPagado'));
    const costos = s(vig, 'costoAdicional').plus(s(rep, 'costoPagado'));
    const capital = s(vig, 'capital').plus(s(rep, 'capitalPagado'));
    return {
        totalInteres: f2(interes),
        totalCostos: f2(costos),
        totalPagar: f2(capital.plus(interes).plus(costos)),
    };
}
export function serializarResumen(r) {
    return {
        ...r,
        capitalPendiente: f2(r.capitalPendiente),
        interesPendiente: f2(r.interesPendiente),
        costoPendiente: f2(r.costoPendiente),
        moraPendiente: f2(r.moraPendiente),
        totalPendiente: f2(r.totalPendiente),
        totalVencido: f2(r.totalVencido),
        capitalVencido: f2(r.capitalVencido),
        proximaCuota: r.proximaCuota
            ? { ...r.proximaCuota, total: f2(r.proximaCuota.total) }
            : null,
    };
}
//# sourceMappingURL=prestamos.service.js.map