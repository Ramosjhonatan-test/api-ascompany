import { Module } from '@nestjs/common';
import { ConsultaController, ConsultaService } from './consulta.controller.js';

@Module({
  controllers: [ConsultaController],
  providers: [ConsultaService],
})
export class ConsultaModule {}
