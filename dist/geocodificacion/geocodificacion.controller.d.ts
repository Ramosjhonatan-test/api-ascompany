import { GeocodificacionService } from './geocodificacion.service.js';
declare class PuntoDto {
    lat: number;
    lng: number;
}
declare class BusquedaDto {
    q: string;
}
export declare class GeocodificacionController {
    private readonly geo;
    constructor(geo: GeocodificacionService);
    inversa(p: PuntoDto): Promise<import("./direccion.js").DireccionLegible | null>;
    buscar(b: BusquedaDto): Promise<{
        calle: string | null;
        zona: string | null;
        ciudad: string | null;
        texto: string;
        lat: number;
        lng: number;
    }[]>;
}
export {};
