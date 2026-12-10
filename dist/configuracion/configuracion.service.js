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
import { aFecha, aISO } from '../comun/util.js';
import { PrismaService } from '../prisma/prisma.service.js';
const NUMERICOS = new Set([
    'margen_seguridad',
    'mora_base_dias',
    'mora_cargo_fijo_cuota',
]);
let ConfiguracionService = class ConfiguracionService {
    prisma;
    bitacora;
    constructor(prisma, bitacora) {
        this.prisma = prisma;
        this.bitacora = bitacora;
    }
    async parametro(clave, porDefecto) {
        const p = await this.prisma.parametro.findUnique({ where: { clave } });
        return p?.valor?.trim() || porDefecto;
    }
    async tramosMora() {
        const t = await this.prisma.tramoMora.findMany({
            where: { activo: true },
            orderBy: { diasDesde: 'asc' },
        });
        return t.map((x) => ({
            diasDesde: x.diasDesde,
            diasHasta: x.diasHasta,
            tasaAnual: x.tasaAnual.toString(),
        }));
    }
    async categoriasCartera() {
        const c = await this.prisma.categoriaCartera.findMany({
            orderBy: { orden: 'asc' },
        });
        return c.map((x) => ({
            codigo: x.codigo,
            diasDesde: x.diasDesde,
            diasHasta: x.diasHasta,
        }));
    }
    async calendario() {
        const [feriados, noHabiles] = await Promise.all([
            this.prisma.feriado.findMany({ select: { fecha: true } }),
            this.parametro('dias_no_habiles', '0,6'),
        ]);
        return {
            feriados: feriados.map((f) => aISO(f.fecha)),
            diasNoHabiles: noHabiles
                .split(',')
                .map((d) => Number(d.trim()))
                .filter((d) => Number.isInteger(d) && d >= 0 && d <= 6),
        };
    }
    async reglasMora() {
        const [tramos, categorias, baseDias, cargoFijo] = await Promise.all([
            this.tramosMora(),
            this.categoriasCartera(),
            this.parametro('mora_base_dias', '360'),
            this.parametro('mora_cargo_fijo_cuota', '0'),
        ]);
        return { tramos, categorias, baseDias: Number(baseDias), cargoFijo };
    }
    productos(soloActivos = false) {
        return this.prisma.producto.findMany({
            where: soloActivos ? { activo: true } : undefined,
            orderBy: { id: 'asc' },
        });
    }
    async crearProducto(dto) {
        this.validarRangos(dto);
        const p = await this.prisma.producto.create({ data: dto });
        await this.bitacora.registrar('CREAR', 'Producto', p.id, { ...dto });
        return p;
    }
    async actualizarProducto(id, dto) {
        const actual = await this.prisma.producto.findUnique({ where: { id } });
        if (!actual)
            throw new NotFoundException('Producto no encontrado');
        this.validarRangos({
            montoMinimo: dto.montoMinimo ?? actual.montoMinimo?.toNumber(),
            montoMaximo: dto.montoMaximo ?? actual.montoMaximo?.toNumber(),
            plazoMinimo: dto.plazoMinimo ?? actual.plazoMinimo ?? undefined,
            plazoMaximo: dto.plazoMaximo ?? actual.plazoMaximo ?? undefined,
        });
        const p = await this.prisma.producto.update({ where: { id }, data: dto });
        await this.bitacora.registrar('ACTUALIZAR', 'Producto', id, { ...dto });
        return p;
    }
    validarRangos(d) {
        if (d.montoMinimo != null &&
            d.montoMaximo != null &&
            d.montoMinimo > d.montoMaximo) {
            throw new BadRequestException('El monto mínimo no puede ser mayor al máximo');
        }
        if (d.plazoMinimo != null &&
            d.plazoMaximo != null &&
            d.plazoMinimo > d.plazoMaximo) {
            throw new BadRequestException('El plazo mínimo no puede ser mayor al máximo');
        }
    }
    listarTramos() {
        return this.prisma.tramoMora.findMany({ orderBy: { diasDesde: 'asc' } });
    }
    async reemplazarTramos(tramos) {
        const ordenados = [...tramos].sort((a, b) => a.diasDesde - b.diasDesde);
        let esperado = 1;
        ordenados.forEach((t, i) => {
            const ultimo = i === ordenados.length - 1;
            if (t.diasDesde !== esperado)
                throw new BadRequestException(`Los tramos deben ser continuos: se esperaba comenzar en el día ${esperado}`);
            if (ultimo && t.diasHasta != null)
                throw new BadRequestException('El último tramo no debe tener límite superior');
            if (!ultimo && (t.diasHasta == null || t.diasHasta < t.diasDesde))
                throw new BadRequestException('Rango de días inválido');
            esperado = (t.diasHasta ?? 0) + 1;
        });
        await this.prisma.$transaction([
            this.prisma.tramoMora.deleteMany(),
            this.prisma.tramoMora.createMany({
                data: ordenados.map((t) => ({
                    diasDesde: t.diasDesde,
                    diasHasta: t.diasHasta ?? null,
                    tasaAnual: t.tasaAnual,
                })),
            }),
        ]);
        await this.bitacora.registrar('ACTUALIZAR', 'TramoMora', null, {
            tramos: ordenados,
        });
        return this.listarTramos();
    }
    listarCategorias() {
        return this.prisma.categoriaCartera.findMany({ orderBy: { orden: 'asc' } });
    }
    async listarFeriados(anio) {
        const f = await this.prisma.feriado.findMany({
            where: anio
                ? {
                    fecha: {
                        gte: aFecha(`${anio}-01-01`),
                        lte: aFecha(`${anio}-12-31`),
                    },
                }
                : undefined,
            orderBy: { fecha: 'asc' },
        });
        return f.map((x) => ({ ...x, fecha: aISO(x.fecha) }));
    }
    async crearFeriado(dto) {
        const f = await this.prisma.feriado.create({
            data: { fecha: aFecha(dto.fecha), descripcion: dto.descripcion },
        });
        await this.bitacora.registrar('CREAR', 'Feriado', f.id, { ...dto });
        return { ...f, fecha: dto.fecha };
    }
    async eliminarFeriado(id) {
        const f = await this.prisma.feriado.delete({ where: { id } });
        await this.bitacora.registrar('ELIMINAR', 'Feriado', id, {
            fecha: aISO(f.fecha),
        });
        return { mensaje: 'Feriado eliminado' };
    }
    listarParametros() {
        return this.prisma.parametro.findMany({ orderBy: { clave: 'asc' } });
    }
    async actualizarParametros(parametros) {
        for (const p of parametros) {
            const existe = await this.prisma.parametro.findUnique({
                where: { clave: p.clave },
            });
            if (!existe)
                throw new BadRequestException(`Parámetro desconocido: ${p.clave}`);
            if (NUMERICOS.has(p.clave) &&
                (p.valor.trim() === '' ||
                    Number.isNaN(Number(p.valor)) ||
                    Number(p.valor) < 0)) {
                throw new BadRequestException(`El parámetro ${p.clave} debe ser un número positivo`);
            }
            if (p.clave === 'margen_seguridad' && Number(p.valor) >= 1) {
                throw new BadRequestException('El margen de seguridad es una fracción (0.20 = 20 %)');
            }
        }
        await this.prisma.$transaction(parametros.map((p) => this.prisma.parametro.update({
            where: { clave: p.clave },
            data: { valor: p.valor.trim() },
        })));
        await this.bitacora.registrar('ACTUALIZAR', 'Parametro', null, {
            parametros,
        });
        return this.listarParametros();
    }
};
ConfiguracionService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        BitacoraService])
], ConfiguracionService);
export { ConfiguracionService };
//# sourceMappingURL=configuracion.service.js.map