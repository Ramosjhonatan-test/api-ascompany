import { Module } from '@nestjs/common';
import { GeocodificacionController } from './geocodificacion.controller.js';
import { GeocodificacionService } from './geocodificacion.service.js';

@Module({
  controllers: [GeocodificacionController],
  providers: [GeocodificacionService],
})
export class GeocodificacionModule {}
