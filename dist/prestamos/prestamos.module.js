var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Global, Module } from '@nestjs/common';
import { DocumentosModule } from '../documentos/documentos.module.js';
import { EstadoCuentaService } from './estado-cuenta.service.js';
import { PrestamosController } from './prestamos.controller.js';
import { PrestamosService } from './prestamos.service.js';
let PrestamosModule = class PrestamosModule {
};
PrestamosModule = __decorate([
    Global(),
    Module({
        imports: [DocumentosModule],
        controllers: [PrestamosController],
        providers: [PrestamosService, EstadoCuentaService],
        exports: [PrestamosService, EstadoCuentaService],
    })
], PrestamosModule);
export { PrestamosModule };
//# sourceMappingURL=prestamos.module.js.map