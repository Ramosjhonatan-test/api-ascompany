var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Publico } from '../comun/decoradores.js';
import { PrismaService } from '../prisma/prisma.service.js';
let SaludController = class SaludController {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async verificar() {
        try {
            await this.prisma.$queryRaw `SELECT 1`;
        }
        catch {
            throw new ServiceUnavailableException('Base de datos no disponible');
        }
        return { estado: 'ok', baseDatos: 'ok', fecha: new Date().toISOString() };
    }
};
__decorate([
    Get(),
    Publico(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SaludController.prototype, "verificar", null);
SaludController = __decorate([
    ApiTags('Salud'),
    Controller('salud'),
    __metadata("design:paramtypes", [PrismaService])
], SaludController);
export { SaludController };
//# sourceMappingURL=salud.controller.js.map