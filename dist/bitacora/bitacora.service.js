var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, Logger } from '@nestjs/common';
import { contexto } from '../comun/contexto.js';
import { aFecha, paginar, resultadoPaginado, } from '../comun/util.js';
import { PrismaService } from '../prisma/prisma.service.js';
let BitacoraService = class BitacoraService {
    prisma;
    log = new Logger('Bitacora');
    constructor(prisma) {
        this.prisma = prisma;
    }
    async registrar(accion, entidad, entidadId, detalle, tx = this.prisma, usuarioId) {
        const ctx = contexto.actual();
        try {
            await tx.bitacora.create({
                data: {
                    usuarioId: usuarioId ?? ctx.usuario?.id ?? null,
                    accion,
                    entidad,
                    entidadId: entidadId == null ? null : String(entidadId),
                    detalle: detalle
                        ? JSON.parse(JSON.stringify(detalle))
                        : undefined,
                    ip: ctx.ip ?? null,
                    userAgent: ctx.userAgent ?? null,
                },
            });
        }
        catch (e) {
            if (tx !== this.prisma)
                throw e;
            this.log.error(`No se pudo registrar en bitácora: ${String(e)}`);
        }
    }
    async listar(f) {
        const where = {
            usuarioId: f.usuarioId,
            entidad: f.entidad,
            accion: f.accion,
            fecha: {
                gte: f.desde ? aFecha(f.desde) : undefined,
                lt: f.hasta
                    ? new Date(aFecha(f.hasta).getTime() + 86_400_000)
                    : undefined,
            },
        };
        const [datos, total] = await this.prisma.$transaction([
            this.prisma.bitacora.findMany({
                where,
                orderBy: { fecha: 'desc' },
                ...paginar(f),
                include: {
                    usuario: {
                        select: { username: true, nombres: true, apellidos: true },
                    },
                },
            }),
            this.prisma.bitacora.count({ where }),
        ]);
        return resultadoPaginado(datos.map((b) => ({ ...b, id: b.id.toString() })), total, f);
    }
};
BitacoraService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], BitacoraService);
export { BitacoraService };
//# sourceMappingURL=bitacora.service.js.map