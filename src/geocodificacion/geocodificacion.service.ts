import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { interpretarDireccion, type DireccionOsm } from './direccion.js';

interface RespuestaInversa {
  name?: string;
  display_name?: string;
  address?: DireccionOsm;
  error?: string;
}
interface ResultadoBusqueda extends RespuestaInversa {
  lat: string;
  lon: string;
}

/** Zona de trabajo de la empresa (La Paz y El Alto): se prefieren resultados aquí. */
const AREA_PREFERIDA = '-68.35,-16.38,-67.95,-16.65';
const UN_DIA = 24 * 60 * 60 * 1000;

/**
 * Direcciones a partir de coordenadas (y al revés) con Nominatim de OpenStreetMap.
 * Se respeta su política de uso: una consulta por segundo como máximo, aplicación
 * identificada y resultados en caché. NOMINATIM_URL permite usar un servidor propio.
 */
@Injectable()
export class GeocodificacionService {
  private readonly log = new Logger('Geocodificacion');
  private readonly base: string;
  private readonly cache = new Map<string, { hasta: number; valor: unknown }>();
  private cola: Promise<void> = Promise.resolve();
  private ultima = 0;

  constructor(config: ConfigService) {
    this.base = config
      .get<string>('NOMINATIM_URL', 'https://nominatim.openstreetmap.org')
      .replace(/\/$/, '');
  }

  /** Espera su turno para no superar una consulta por segundo. */
  private turno() {
    const t = this.cola.then(async () => {
      const espera = this.ultima + 1100 - Date.now();
      if (espera > 0) await new Promise((r) => setTimeout(r, espera));
      this.ultima = Date.now();
    });
    this.cola = t.catch(() => undefined);
    return t;
  }

  private async consultar<T>(
    ruta: string,
    params: Record<string, string>,
  ): Promise<T> {
    const clave = `${ruta}?${new URLSearchParams(params)}`;
    const guardado = this.cache.get(clave);
    if (guardado && guardado.hasta > Date.now()) return guardado.valor as T;

    await this.turno();
    const url = new URL(`${this.base}/${ruta}`);
    for (const [k, v] of Object.entries({
      ...params,
      format: 'jsonv2',
      'accept-language': 'es',
    }))
      url.searchParams.set(k, v);
    let r: Response;
    try {
      r = await fetch(url, {
        headers: {
          'User-Agent':
            'ASCOMPANY-ControlFinanciero/1.0 (sistema interno de cartera)',
        },
        signal: AbortSignal.timeout(8000),
      });
    } catch (e) {
      this.log.warn(
        `Sin conexión con el servicio de direcciones: ${String(e)}`,
      );
      throw new ServiceUnavailableException(
        'No hay conexión con el servicio de direcciones. Escriba la dirección a mano.',
      );
    }
    if (!r.ok) {
      this.log.warn(`El servicio de direcciones respondió ${r.status}`);
      throw new ServiceUnavailableException(
        'El servicio de direcciones no está disponible. Escriba la dirección a mano.',
      );
    }
    const valor = (await r.json()) as T;
    if (this.cache.size > 1000)
      this.cache.delete(this.cache.keys().next().value!);
    this.cache.set(clave, { hasta: Date.now() + UN_DIA, valor });
    return valor;
  }

  /** Calle, zona y ciudad del punto marcado en el mapa. */
  async inversa(lat: number, lng: number) {
    // ~1 m de precisión: puntos casi iguales comparten la caché
    const r = await this.consultar<RespuestaInversa>('reverse', {
      lat: lat.toFixed(5),
      lon: lng.toFixed(5),
      zoom: '18',
      addressdetails: '1',
    });
    if (r.error || !r.address) return null;
    return interpretarDireccion(r.address, r.name);
  }

  /** Lugares que coinciden con lo escrito (se llama al presionar Buscar, no por cada letra). */
  async buscar(texto: string) {
    const r = await this.consultar<ResultadoBusqueda[]>('search', {
      q: texto,
      countrycodes: 'bo',
      viewbox: AREA_PREFERIDA,
      bounded: '0',
      addressdetails: '1',
      limit: '6',
    });
    const vistos = new Set<string>();
    return (
      r
        .map((x) => ({
          lat: Number(x.lat),
          lng: Number(x.lon),
          ...interpretarDireccion(x.address, x.name),
        }))
        // La misma dirección puede venir repetida (por ejemplo, una plaza y su entorno)
        .filter((x) => !vistos.has(x.texto) && vistos.add(x.texto))
    );
  }
}
