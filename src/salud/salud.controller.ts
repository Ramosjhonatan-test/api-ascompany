import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Publico } from '../comun/decoradores.js';
import { PrismaService } from '../prisma/prisma.service.js';

@ApiTags('Salud')
@Controller('salud')
export class SaludController {
  constructor(private readonly prisma: PrismaService) {}

  /** Verifica que la API y la base de datos respondan. */
  @Get()
  @Publico()
  async verificar() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
    } catch {
      throw new ServiceUnavailableException('Base de datos no disponible');
    }
    return { estado: 'ok', baseDatos: 'ok', fecha: new Date().toISOString() };
  }
}
