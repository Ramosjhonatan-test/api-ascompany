import { Global, Module } from '@nestjs/common';
import { CobranzaController } from './cobranza.controller.js';
import { CobranzaService } from './cobranza.service.js';

@Global()
@Module({
  controllers: [CobranzaController],
  providers: [CobranzaService],
  exports: [CobranzaService],
})
export class CobranzaModule {}
