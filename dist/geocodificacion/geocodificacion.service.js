var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, Logger, ServiceUnavailableException, } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { interpretarDireccion } from './direccion.js';
const AREA_PREFERIDA = '-68.35,-16.38,-67.95,-16.65';
const UN_DIA = 24 * 60 * 60 * 1000;
let GeocodificacionService = class GeocodificacionService {
    log = new Logger('Geocodificacion');
    base;
    cache = new Map();
    cola = Promise.resolve();
    ultima = 0;
    constructor(config) {
        this.base = config
            .get('NOMINATIM_URL', 'https://nominatim.openstreetmap.org')
            .replace(/\/$/, '');
    }
    turno() {
        const t = this.cola.then(async () => {
            const espera = this.ultima + 1100 - Date.now();
            if (espera > 0)
                await new Promise((r) => setTimeout(r, espera));
            this.ultima = Date.now();
        });
        this.cola = t.catch(() => undefined);
        return t;
    }
    async consultar(ruta, params) {
        const clave = `${ruta}?${new URLSearchParams(params)}`;
        const guardado = this.cache.get(clave);
        if (guardado && guardado.hasta > Date.now())
            return guardado.valor;
        await this.turno();
        const url = new URL(`${this.base}/${ruta}`);
        for (const [k, v] of Object.entries({
            ...params,
            format: 'jsonv2',
            'accept-language': 'es',
        }))
            url.searchParams.set(k, v);
        let r;
        try {
            r = await fetch(url, {
                headers: {
                    'User-Agent': 'ASCOMPANY-ControlFinanciero/1.0 (sistema interno de cartera)',
                },
                signal: AbortSignal.timeout(8000),
            });
        }
        catch (e) {
            this.log.warn(`Sin conexión con el servicio de direcciones: ${String(e)}`);
            throw new ServiceUnavailableException('No hay conexión con el servicio de direcciones. Escriba la dirección a mano.');
        }
        if (!r.ok) {
            this.log.warn(`El servicio de direcciones respondió ${r.status}`);
            throw new ServiceUnavailableException('El servicio de direcciones no está disponible. Escriba la dirección a mano.');
        }
        const valor = (await r.json());
        if (this.cache.size > 1000)
            this.cache.delete(this.cache.keys().next().value);
        this.cache.set(clave, { hasta: Date.now() + UN_DIA, valor });
        return valor;
    }
    async inversa(lat, lng) {
        const r = await this.consultar('reverse', {
            lat: lat.toFixed(5),
            lon: lng.toFixed(5),
            zoom: '18',
            addressdetails: '1',
        });
        if (r.error || !r.address)
            return null;
        return interpretarDireccion(r.address, r.name);
    }
    async buscar(texto) {
        const r = await this.consultar('search', {
            q: texto,
            countrycodes: 'bo',
            viewbox: AREA_PREFERIDA,
            bounded: '0',
            addressdetails: '1',
            limit: '6',
        });
        const vistos = new Set();
        return (r
            .map((x) => ({
            lat: Number(x.lat),
            lng: Number(x.lon),
            ...interpretarDireccion(x.address, x.name),
        }))
            .filter((x) => !vistos.has(x.texto) && vistos.add(x.texto)));
    }
};
GeocodificacionService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], GeocodificacionService);
export { GeocodificacionService };
//# sourceMappingURL=geocodificacion.service.js.map