import { Controller, Get, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Transform, Type } from 'class-transformer';
import {
  IsLatitude,
  IsLongitude,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Permisos } from '../comun/decoradores.js';
import { GeocodificacionService } from './geocodificacion.service.js';

class PuntoDto {
  @Type(() => Number) @IsLatitude({ message: 'Latitud inválida' }) lat!: number;
  @Type(() => Number)
  @IsLongitude({ message: 'Longitud inválida' })
  lng!: number;
}

class BusquedaDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @MinLength(3, { message: 'Escriba al menos 3 letras' })
  @MaxLength(120)
  q!: string;
}

@ApiTags('Direcciones (mapa)')
@ApiBearerAuth()
@Controller('geocodificacion')
@Permisos('clientes.gestionar')
// Un servicio externo: se limita por usuario además de la cola de 1 consulta por segundo
@Throttle({ default: { ttl: 60_000, limit: 40 } })
export class GeocodificacionController {
  constructor(private readonly geo: GeocodificacionService) {}

  @Get('inversa')
  inversa(@Query() p: PuntoDto) {
    return this.geo.inversa(p.lat, p.lng);
  }

  @Get('buscar')
  buscar(@Query() b: BusquedaDto) {
    return this.geo.buscar(b.q);
  }
}
