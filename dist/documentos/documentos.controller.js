var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post, StreamableFile, UploadedFile, UseInterceptors, } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { memoryStorage } from 'multer';
import { Permisos } from '../comun/decoradores.js';
import { TAMANO_MAXIMO } from './almacen.js';
import { SubirDocumentoDto } from './documentos.dto.js';
import { DocumentosService } from './documentos.service.js';
const ArchivoUnico = () => UseInterceptors(FileInterceptor('archivo', {
    storage: memoryStorage(),
    limits: { fileSize: TAMANO_MAXIMO, files: 1, fields: 4 },
}));
let DocumentosController = class DocumentosController {
    documentos;
    constructor(documentos) {
        this.documentos = documentos;
    }
    deCliente(id) {
        return this.documentos.expediente('cliente', id);
    }
    subirDeCliente(id, dto, archivo) {
        return this.documentos.subir('cliente', id, dto.tipo, archivo, dto.observacion);
    }
    deGarante(id) {
        return this.documentos.expediente('garante', id);
    }
    subirDeGarante(id, dto, archivo) {
        return this.documentos.subir('garante', id, dto.tipo, archivo, dto.observacion);
    }
    dePrestamo(id) {
        return this.documentos.expedientePrestamo(id);
    }
    async ver(id) {
        const { documento, contenido } = await this.documentos.archivo(id);
        return new StreamableFile(contenido, {
            type: documento.mimeType,
            disposition: `inline; filename*=UTF-8''${encodeURIComponent(documento.nombreOriginal)}`,
            length: contenido.length,
        });
    }
    async eliminar(id) {
        await this.documentos.eliminar(id);
    }
};
__decorate([
    Get('clientes/:id/documentos'),
    Permisos('clientes.ver'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], DocumentosController.prototype, "deCliente", null);
__decorate([
    Post('clientes/:id/documentos'),
    Permisos('clientes.gestionar'),
    ApiConsumes('multipart/form-data'),
    ArchivoUnico(),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __param(2, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, SubirDocumentoDto, Object]),
    __metadata("design:returntype", void 0)
], DocumentosController.prototype, "subirDeCliente", null);
__decorate([
    Get('garantes/:id/documentos'),
    Permisos('clientes.ver'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], DocumentosController.prototype, "deGarante", null);
__decorate([
    Post('garantes/:id/documentos'),
    Permisos('clientes.gestionar'),
    ApiConsumes('multipart/form-data'),
    ArchivoUnico(),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __param(2, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, SubirDocumentoDto, Object]),
    __metadata("design:returntype", void 0)
], DocumentosController.prototype, "subirDeGarante", null);
__decorate([
    Get('prestamos/:id/expediente'),
    Permisos('prestamos.ver'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], DocumentosController.prototype, "dePrestamo", null);
__decorate([
    Get('documentos/:id/archivo'),
    Permisos('clientes.ver'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], DocumentosController.prototype, "ver", null);
__decorate([
    Delete('documentos/:id'),
    Permisos('clientes.gestionar'),
    HttpCode(204),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], DocumentosController.prototype, "eliminar", null);
DocumentosController = __decorate([
    ApiTags('Documentos del expediente'),
    ApiBearerAuth(),
    Controller(),
    __metadata("design:paramtypes", [DocumentosService])
], DocumentosController);
export { DocumentosController };
//# sourceMappingURL=documentos.controller.js.map