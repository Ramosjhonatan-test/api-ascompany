import { type CuotaRegistrada, type FechaISO, type ReglasMora } from '../calculos/index.js';
import { ConfiguracionService } from '../configuracion/configuracion.service.js';
import type { Cuota } from '../generated/prisma/client.js';
export declare function aCuotaRegistrada(c: Cuota): CuotaRegistrada;
export declare class EstadoCuentaService {
    private readonly config;
    constructor(config: ConfiguracionService);
    reglas(): Promise<ReglasMora>;
    calcular(cuotas: Cuota[], fechaCorte?: FechaISO, reglas?: ReglasMora): Promise<{
        cuotas: import("../calculos/estado-cuenta.js").CuotaEstado[];
        resumen: import("../calculos/estado-cuenta.js").ResumenCuenta;
    }>;
}
