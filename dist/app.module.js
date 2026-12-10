var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module, } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { AuthModule } from './auth/auth.module.js';
import { BitacoraModule } from './bitacora/bitacora.module.js';
import { ClientesModule } from './clientes/clientes.module.js';
import { CobranzaModule } from './cobranza/cobranza.module.js';
import { ContextoMiddleware } from './comun/contexto.js';
import { FiltroErrores } from './comun/filtro-errores.js';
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
let AppModule = class AppModule {
    configure(consumer) {
        consumer.apply(ContextoMiddleware).forRoutes('{*ruta}');
    }
};
AppModule = __decorate([
    Module({
        imports: [
            ConfigModule.forRoot({ isGlobal: true }),
            ThrottlerModule.forRoot([{ ttl: 60_000, limit: 300 }]),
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
            { provide: APP_GUARD, useClass: ThrottlerGuard },
            { provide: APP_GUARD, useClass: AutenticacionGuard },
            { provide: APP_GUARD, useClass: PermisosGuard },
            { provide: APP_FILTER, useClass: FiltroErrores },
        ],
    })
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map