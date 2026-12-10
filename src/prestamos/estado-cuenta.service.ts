import { Injectable } from '@nestjs/common';
import {
  calcularEstadoCuenta,
  type CuotaRegistrada,
  type FechaISO,
  type ReglasMora,
} from '../calculos/index.js';
import { aISO, hoyISO } from '../comun/util.js';
import { ConfiguracionService } from '../configuracion/configuracion.service.js';
import type { Cuota } from '../generated/prisma/client.js';

/** Convierte cuotas de la BD al formato del motor de cálculo. */
export function aCuotaRegistrada(c: Cuota): CuotaRegistrada {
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

/** Estado de cuenta con las reglas de mora vigentes en la configuración. */
@Injectable()
export class EstadoCuentaService {
  constructor(private readonly config: ConfiguracionService) {}

  reglas(): Promise<ReglasMora> {
    return this.config.reglasMora();
  }

  async calcular(
    cuotas: Cuota[],
    fechaCorte: FechaISO = hoyISO(),
    reglas?: ReglasMora,
  ) {
    return calcularEstadoCuenta(
      cuotas.map(aCuotaRegistrada),
      fechaCorte,
      reglas ?? (await this.reglas()),
    );
  }
}
