var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Catch, HttpException, HttpStatus, Logger, } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
let FiltroErrores = class FiltroErrores {
    log = new Logger('Errores');
    catch(error, host) {
        const res = host.switchToHttp().getResponse();
        if (error instanceof HttpException) {
            const cuerpo = error.getResponse();
            const mensaje = typeof cuerpo === 'string'
                ? cuerpo
                : (cuerpo.message ?? error.message);
            return res
                .status(error.getStatus())
                .json({ statusCode: error.getStatus(), message: mensaje });
        }
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                return res.status(HttpStatus.CONFLICT).json({
                    statusCode: HttpStatus.CONFLICT,
                    message: 'Ya existe un registro con esos datos',
                });
            }
            if (error.code === 'P2025') {
                return res.status(HttpStatus.NOT_FOUND).json({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: 'Registro no encontrado',
                });
            }
            if (error.code === 'P2003') {
                return res.status(HttpStatus.CONFLICT).json({
                    statusCode: HttpStatus.CONFLICT,
                    message: 'El registro está relacionado con otros datos',
                });
            }
        }
        this.log.error(error instanceof Error ? error.stack : String(error));
        return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
            statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
            message: 'Ocurrió un error interno. Intente nuevamente.',
        });
    }
};
FiltroErrores = __decorate([
    Catch()
], FiltroErrores);
export { FiltroErrores };
//# sourceMappingURL=filtro-errores.js.map