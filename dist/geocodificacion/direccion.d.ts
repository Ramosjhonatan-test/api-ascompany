export interface DireccionOsm {
    road?: string;
    pedestrian?: string;
    footway?: string;
    path?: string;
    house_number?: string;
    neighbourhood?: string;
    suburb?: string;
    quarter?: string;
    hamlet?: string;
    city_district?: string;
    city?: string;
    town?: string;
    village?: string;
    municipality?: string;
    state?: string;
}
export interface DireccionLegible {
    calle: string | null;
    zona: string | null;
    ciudad: string | null;
    texto: string;
}
export declare function interpretarDireccion(a?: DireccionOsm, nombreLugar?: string): DireccionLegible;
