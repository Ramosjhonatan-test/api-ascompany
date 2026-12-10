import {
  Module,
  type MiddlewareConsumer,
  type NestModule,
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { AuthModule } from './auth/auth.module.js';
import { BitacoraModule } from './bitacora/bitacora.module.js';
import { ClientesModule } from './clientes/clientes.module.js';
import { CobranzaModule } from './cobranza/cobranza.module.js';
import { ContextoMiddleware } from './comun/contexto.js';
import { FiltroErrores } from './comun/filtro-errores.js';
import { LimiteGuard } from './comun/limite.js';
import { AutenticacionGuard, PermisosGuard } from './comun/guards.js';
import { ConfiguracionModule } from './configuracion/configuracion.module.js';
import { ConsultaModule } from './consulta/consulta.module.js';
import { DocumentosModule } from './documentos/documentos.module.js';
import { GeocodificacionModule } from './geocodificacion/geocodificacion.module.js';
import { PagosModule } from './pagos/pagos.module.js';
import { PrestamosModule } from './prestamos/prestamos.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ReportesModule } from './reportes/reportes.module.js';
import { SaludController } from './salud/salud.controller.js';
import { UsuariosModule } from './usuarios/usuarios.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    BitacoraModule,
    AuthModule,
    ConfiguracionModule,
    UsuariosModule,
    ClientesModule,
    DocumentosModule,
    GeocodificacionModule,
    PrestamosModule,
    PagosModule,
    CobranzaModule,
    ReportesModule,
    ConsultaModule,
  ],
  controllers: [SaludController],
  providers: [
    // Límite general por IP (login y consulta pública tienen límites más estrictos, ver comun/limite.ts).
    // Orden: límite de solicitudes → autenticación → permisos
    { provide: APP_GUARD, useClass: LimiteGuard },
    { provide: APP_GUARD, useClass: AutenticacionGuard },
    { provide: APP_GUARD, useClass: PermisosGuard },
    { provide: APP_FILTER, useClass: FiltroErrores },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(ContextoMiddleware).forRoutes('{*ruta}');
  }
}
