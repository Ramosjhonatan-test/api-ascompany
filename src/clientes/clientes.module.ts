import { Module } from '@nestjs/common';
import { DocumentosModule } from '../documentos/documentos.module.js';
import { ClientesController } from './clientes.controller.js';
import { ClientesService } from './clientes.service.js';

@Module({
  imports: [DocumentosModule],
  controllers: [ClientesController],
  providers: [ClientesService],
})
export class ClientesModule {}
