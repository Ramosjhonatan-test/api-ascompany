var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable, Logger, NotFoundException, } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BitacoraService } from '../bitacora/bitacora.service.js';
import { contexto } from '../comun/contexto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { Almacen, detectarFormato, limpiarNombre, TAMANO_MAXIMO, } from './almacen.js';
import { evaluarExpediente, REQUISITOS, } from './requisitos.js';
const SELECCION = {
    id: true,
    tipo: true,
    nombreOriginal: true,
    mimeType: true,
    tamano: true,
    observacion: true,
    creadoEn: true,
    subidoPor: { select: { nombres: true, apellidos: true } },
};
let DocumentosService = class DocumentosService {
    prisma;
    bitacora;
    log = new Logger('Documentos');
    almacen;
    constructor(prisma, bitacora, config) {
        this.prisma = prisma;
        this.bitacora = bitacora;
        this.almacen = new Almacen(config.get('DIRECTORIO_DOCUMENTOS', 'almacen/documentos'));
    }
    dueno(persona, id) {
        return persona === 'cliente' ? { clienteId: id } : { garanteId: id };
    }
    async existe(persona, id) {
        const n = persona === 'cliente'
            ? await this.prisma.cliente.count({ where: { id } })
            : await this.prisma.garante.count({ where: { id } });
        if (!n)
            throw new NotFoundException(persona === 'cliente'
                ? 'Cliente no encontrado'
                : 'Garante no encontrado');
    }
    async expediente(persona, id) {
        await this.existe(persona, id);
        const documentos = await this.prisma.documento.findMany({
            where: this.dueno(persona, id),
            orderBy: { creadoEn: 'asc' },
            select: SELECCION,
        });
        return {
            requisitos: REQUISITOS[persona].map((r) => ({
                ...r,
                documentos: documentos.filter((d) => d.tipo === r.tipo),
            })),
            resumen: evaluarExpediente(persona, documentos.map((d) => d.tipo)),
        };
    }
    async resumenes(persona, ids) {
        const tipos = new Map();
        if (ids.length) {
            const docs = await this.prisma.documento.findMany({
                where: persona === 'cliente'
                    ? { clienteId: { in: ids } }
                    : { garanteId: { in: ids } },
                select: { clienteId: true, garanteId: true, tipo: true },
                distinct: ['clienteId', 'garanteId', 'tipo'],
            });
            for (const d of docs) {
                const dueno = (persona === 'cliente' ? d.clienteId : d.garanteId);
                tipos.set(dueno, [...(tipos.get(dueno) ?? []), d.tipo]);
            }
        }
        return new Map(ids.map((i) => [i, evaluarExpediente(persona, tipos.get(i) ?? [])]));
    }
    async subir(persona, id, tipo, archivo, observacion) {
        await this.existe(persona, id);
        if (!REQUISITOS[persona].some((r) => r.tipo === tipo))
            throw new BadRequestException('Tipo de documento no válido');
        if (!archivo?.buffer?.length)
            throw new BadRequestException('Adjunte un archivo');
        if (archivo.size > TAMANO_MAXIMO)
            throw new BadRequestException('El archivo supera los 10 MB');
        const formato = detectarFormato(archivo.buffer);
        if (!formato)
            throw new BadRequestException('Solo se aceptan archivos PDF, JPG, PNG o WEBP');
        const { relativa, sha256 } = await this.almacen.guardar(`${persona}s/${id}`, archivo.buffer, formato.ext);
        try {
            const d = await this.prisma.documento.create({
                data: {
                    ...this.dueno(persona, id),
                    tipo,
                    nombreOriginal: limpiarNombre(archivo.originalname),
                    archivo: relativa,
                    mimeType: formato.mime,
                    tamano: archivo.size,
                    sha256,
                    observacion: observacion?.trim() || null,
                    subidoPorId: contexto.actual().usuario?.id,
                },
                select: SELECCION,
            });
            await this.bitacora.registrar('CREAR', 'Documento', d.id, {
                [`${persona}Id`]: id,
                tipo,
                nombre: d.nombreOriginal,
            });
            return d;
        }
        catch (e) {
            await this.almacen.eliminar(relativa);
            throw e;
        }
    }
    async archivo(id) {
        const d = await this.prisma.documento.findUnique({ where: { id } });
        if (!d)
            throw new NotFoundException('Documento no encontrado');
        try {
            return { documento: d, contenido: await this.almacen.leer(d.archivo) };
        }
        catch (e) {
            this.log.error(`Falta el archivo del documento ${id}: ${String(e)}`);
            throw new NotFoundException('El archivo del documento no está disponible');
        }
    }
    async eliminar(id) {
        const d = await this.prisma.documento.findUnique({ where: { id } });
        if (!d)
            throw new NotFoundException('Documento no encontrado');
        await this.prisma.documento.delete({ where: { id } });
        await this.bitacora.registrar('ELIMINAR', 'Documento', id, {
            clienteId: d.clienteId,
            garanteId: d.garanteId,
            tipo: d.tipo,
            nombre: d.nombreOriginal,
            sha256: d.sha256,
        });
        await this.almacen
            .eliminar(d.archivo)
            .catch((e) => this.log.warn(`No se borró ${d.archivo}: ${String(e)}`));
    }
    async expedientePrestamo(prestamoId) {
        const p = await this.prisma.prestamo.findUnique({
            where: { id: prestamoId },
            select: {
                clienteId: true,
                garantes: {
                    select: {
                        garante: {
                            select: {
                                id: true,
                                nombres: true,
                                apellidoPaterno: true,
                                apellidoMaterno: true,
                            },
                        },
                    },
                },
            },
        });
        if (!p)
            throw new NotFoundException('Préstamo no encontrado');
        const cliente = (await this.resumenes('cliente', [p.clienteId])).get(p.clienteId);
        const rg = await this.resumenes('garante', p.garantes.map((g) => g.garante.id));
        const garantes = p.garantes.map(({ garante: g }) => ({
            ...g,
            ...rg.get(g.id),
        }));
        return {
            cliente,
            garantes,
            completo: cliente.completo && garantes.every((g) => g.completo),
            exigido: await this.exigido(),
        };
    }
    async exigido() {
        const p = await this.prisma.parametro.findUnique({
            where: { clave: 'exigir_expediente_completo' },
        });
        return (p?.valor ?? 'SI').trim().toUpperCase() !== 'NO';
    }
};
DocumentosService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        BitacoraService,
        ConfigService])
], DocumentosService);
export { DocumentosService };
//# sourceMappingURL=documentos.service.js.map