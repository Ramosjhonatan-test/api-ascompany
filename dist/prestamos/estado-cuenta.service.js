var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { calcularEstadoCuenta, } from '../calculos/index.js';
import { aISO, hoyISO } from '../comun/util.js';
import { ConfiguracionService } from '../configuracion/configuracion.service.js';
export function aCuotaRegistrada(c) {
    return {
        id: c.id,
        numero: c.numero,
        fechaVencimiento: aISO(c.fechaVencimiento),
        capital: c.capital.toString(),
        interes: c.interes.toString(),
        costoAdicional: c.costoAdicional.toString(),
        capitalPagado: c.capitalPagado.toString(),
        interesPagado: c.interesPagado.toString(),
        costoPagado: c.costoPagado.toString(),
        moraPagada: c.moraPagada.toString(),
        estado: c.estado,
    };
}
let EstadoCuentaService = class EstadoCuentaService {
    config;
    constructor(config) {
        this.config = config;
    }
    reglas() {
        return this.config.reglasMora();
    }
    async calcular(cuotas, fechaCorte = hoyISO(), reglas) {
        return calcularEstadoCuenta(cuotas.map(aCuotaRegistrada), fechaCorte, reglas ?? (await this.reglas()));
    }
};
EstadoCuentaService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfiguracionService])
], EstadoCuentaService);
export { EstadoCuentaService };
//# sourceMappingURL=estado-cuenta.service.js.map