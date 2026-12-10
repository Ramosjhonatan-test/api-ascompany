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
import { calcularCapacidadPago } from '../calculos/index.js';
import { contexto } from '../comun/contexto.js';
import { aFecha, hoyISO, negocio, paginar, resultadoPaginado, } from '../comun/util.js';
import { ConfiguracionService } from '../configuracion/configuracion.service.js';
import { DocumentosService } from '../documentos/documentos.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
function filtroBusqueda(buscar) {
    if (!buscar)
        return undefined;
    const palabras = buscar.trim().split(/\s+/).slice(0, 4);
    return palabras.map((p) => ({
        OR: ['ci', 'nombres', 'apellidoPaterno', 'apellidoMaterno'].map((campo) => ({
            [campo]: { contains: p, mode: 'insensitive' },
        })),
    }));
}
function validarFechaNacimiento(fecha) {
    if (!fecha)
        return;
    const hoy = hoyISO();
    const limite = `${Number(hoy.slice(0, 4)) - 18}${hoy.slice(4)}`;
    if (fecha > limite)
        throw new BadRequestException('Debe ser mayor de 18 años');
    if (fecha < '1920-01-01')
        throw new BadRequestException('Fecha de nacimiento no válida');
}
let ClientesService = class ClientesService {
    prisma;
    bitacora;
    config;
    documentos;
    constructor(prisma, bitacora, config, documentos) {
        this.prisma = prisma;
        this.bitacora = bitacora;
        this.config = config;
        this.documentos = documentos;
    }
    async listar(f) {
        const where = {
            activo: f.activo,
            AND: filtroBusqueda(f.buscar),
        };
        const [datos, total] = await this.prisma.$transaction([
            this.prisma.cliente.findMany({
                where,
                orderBy: [{ apellidoPaterno: 'asc' }, { nombres: 'asc' }],
                ...paginar(f),
                include: {
                    _count: {
                        select: {
                            prestamos: {
                                where: { estado: { in: ['VIGENTE', 'REPROGRAMADO'] } },
                            },
                        },
                    },
                },
            }),
            this.prisma.cliente.count({ where }),
        ]);
        const expedientes = await this.documentos.resumenes('cliente', datos.map((c) => c.id));
        return resultadoPaginado(datos.map(({ _count, ...c }) => ({
            ...c,
            prestamosActivos: _count.prestamos,
            expediente: expedientes.get(c.id),
        })), total, f);
    }
    async obtener(id) {
        const c = await this.prisma.cliente.findUnique({
            where: { id },
            include: {
                prestamos: {
                    orderBy: { fechaSolicitud: 'desc' },
                    select: {
                        id: true,
                        numero: true,
                        monto: true,
                        estado: true,
                        saldoCapital: true,
                        frecuencia: true,
                        numeroCuotas: true,
                        fechaDesembolso: true,
                        producto: { select: { nombre: true } },
                    },
                },
                evaluaciones: {
                    orderBy: { fecha: 'desc' },
                    take: 10,
                    include: {
                        evaluadoPor: { select: { nombres: true, apellidos: true } },
                    },
                },
                registradoPor: { select: { nombres: true, apellidos: true } },
            },
        });
        if (!c)
            throw new NotFoundException('Cliente no encontrado');
        return c;
    }
    async crear(dto) {
        validarFechaNacimiento(dto.fechaNacimiento);
        const c = await this.prisma.cliente.create({
            data: {
                ...dto,
                complemento: dto.complemento ?? '',
                fechaNacimiento: aFecha(dto.fechaNacimiento),
                registradoPorId: contexto.actual().usuario?.id,
            },
        });
        await this.bitacora.registrar('CREAR', 'Cliente', c.id, { ci: c.ci });
        return c;
    }
    async actualizar(id, dto) {
        validarFechaNacimiento(dto.fechaNacimiento);
        await this.existe(id);
        const c = await this.prisma.cliente.update({
            where: { id },
            data: {
                ...dto,
                fechaNacimiento: dto.fechaNacimiento
                    ? aFecha(dto.fechaNacimiento)
                    : undefined,
            },
        });
        await this.bitacora.registrar('ACTUALIZAR', 'Cliente', id, { ...dto });
        return c;
    }
    async existe(id) {
        if (!(await this.prisma.cliente.count({ where: { id } })))
            throw new NotFoundException('Cliente no encontrado');
    }
    async crearEvaluacion(clienteId, dto) {
        await this.existe(clienteId);
        const margenSeguridad = await this.config.parametro('margen_seguridad', '0.20');
        const { saldoDisponible, capacidadPago } = negocio(() => calcularCapacidadPago({ ...dto, margenSeguridad }));
        const e = await this.prisma.evaluacionCrediticia.create({
            data: {
                clienteId,
                ventasMensuales: dto.ventasMensuales,
                costoVentas: dto.costoVentas,
                gastosOperativos: dto.gastosOperativos,
                gastosFamiliares: dto.gastosFamiliares,
                otrosIngresos: dto.otrosIngresos ?? 0,
                otrasDeudas: dto.otrasDeudas ?? 0,
                observaciones: dto.observaciones,
                saldoDisponible: saldoDisponible.toFixed(2),
                margenSeguridad,
                capacidadPago: capacidadPago.toFixed(2),
                evaluadoPorId: contexto.actual().usuario.id,
            },
        });
        await this.bitacora.registrar('CREAR', 'EvaluacionCrediticia', e.id, {
            clienteId,
            capacidadPago: e.capacidadPago,
        });
        return e;
    }
    async listarGarantes(f) {
        const where = {
            activo: f.activo,
            AND: filtroBusqueda(f.buscar),
        };
        const [datos, total] = await this.prisma.$transaction([
            this.prisma.garante.findMany({
                where,
                orderBy: [{ apellidoPaterno: 'asc' }, { nombres: 'asc' }],
                ...paginar(f),
            }),
            this.prisma.garante.count({ where }),
        ]);
        const expedientes = await this.documentos.resumenes('garante', datos.map((g) => g.id));
        return resultadoPaginado(datos.map((g) => ({ ...g, expediente: expedientes.get(g.id) })), total, f);
    }
    async obtenerGarante(id) {
        const g = await this.prisma.garante.findUnique({
            where: { id },
            include: {
                prestamos: {
                    include: {
                        prestamo: {
                            select: {
                                id: true,
                                numero: true,
                                estado: true,
                                monto: true,
                                saldoCapital: true,
                                cliente: {
                                    select: {
                                        nombres: true,
                                        apellidoPaterno: true,
                                        apellidoMaterno: true,
                                    },
                                },
                            },
                        },
                    },
                },
            },
        });
        if (!g)
            throw new NotFoundException('Garante no encontrado');
        return g;
    }
    async crearGarante(dto) {
        validarFechaNacimiento(dto.fechaNacimiento);
        const g = await this.prisma.garante.create({
            data: {
                ...dto,
                complemento: dto.complemento ?? '',
                fechaNacimiento: dto.fechaNacimiento
                    ? aFecha(dto.fechaNacimiento)
                    : undefined,
            },
        });
        await this.bitacora.registrar('CREAR', 'Garante', g.id, { ci: g.ci });
        return g;
    }
    async actualizarGarante(id, dto) {
        validarFechaNacimiento(dto.fechaNacimiento);
        if (!(await this.prisma.garante.count({ where: { id } })))
            throw new NotFoundException('Garante no encontrado');
        const g = await this.prisma.garante.update({
            where: { id },
            data: {
                ...dto,
                fechaNacimiento: dto.fechaNacimiento
                    ? aFecha(dto.fechaNacimiento)
                    : undefined,
            },
        });
        await this.bitacora.registrar('ACTUALIZAR', 'Garante', id, { ...dto });
        return g;
    }
};
ClientesService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        BitacoraService,
        ConfiguracionService,
        DocumentosService])
], ClientesService);
export { ClientesService };
//# sourceMappingURL=clientes.service.js.map