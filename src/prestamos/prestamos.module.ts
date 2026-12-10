import { Global, Module } from '@nestjs/common';
import { DocumentosModule } from '../documentos/documentos.module.js';
import { EstadoCuentaService } from './estado-cuenta.service.js';
import { PrestamosController } from './prestamos.controller.js';
import { PrestamosService } from './prestamos.service.js';

@Global()
@Module({
  imports: [DocumentosModule],
  controllers: [PrestamosController],
  providers: [PrestamosService, EstadoCuentaService],
  exports: [PrestamosService, EstadoCuentaService],
})
export class PrestamosModule {}
