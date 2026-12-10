import { ConfigService } from '@nestjs/config';
export declare class GeocodificacionService {
    private readonly log;
    private readonly base;
    private readonly cache;
    private cola;
    private ultima;
    constructor(config: ConfigService);
    private turno;
    private consultar;
    inversa(lat: number, lng: number): Promise<import("./direccion.js").DireccionLegible | null>;
    buscar(texto: string): Promise<{
        calle: string | null;
        zona: string | null;
        ciudad: string | null;
        texto: string;
        lat: number;
        lng: number;
    }[]>;
}
