var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException } from '@nestjs/common';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Max, MaxLength, Min, } from 'class-validator';
export const ZONA_HORARIA = 'America/La_Paz';
export function hoyISO() {
    return new Intl.DateTimeFormat('en-CA', { timeZone: ZONA_HORARIA }).format(new Date());
}
export function aISO(d) {
    return d.toISOString().slice(0, 10);
}
export function aFecha(f) {
    return new Date(`${f}T00:00:00Z`);
}
export function negocio(fn) {
    try {
        return fn();
    }
    catch (e) {
        if (e instanceof Error && !(e instanceof TypeError))
            throw new BadRequestException(e.message);
        throw e;
    }
}
export class PaginacionDto {
    pagina = 1;
    porPagina = 20;
    buscar;
}
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], PaginacionDto.prototype, "pagina", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(200),
    __metadata("design:type", Number)
], PaginacionDto.prototype, "porPagina", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(100),
    __metadata("design:type", String)
], PaginacionDto.prototype, "buscar", void 0);
export const paginar = (p) => ({
    skip: (p.pagina - 1) * p.porPagina,
    take: p.porPagina,
});
export const resultadoPaginado = (datos, total, p) => ({
    datos,
    total,
    pagina: p.pagina,
    porPagina: p.porPagina,
    paginas: Math.max(1, Math.ceil(total / p.porPagina)),
});
//# sourceMappingURL=util.js.map