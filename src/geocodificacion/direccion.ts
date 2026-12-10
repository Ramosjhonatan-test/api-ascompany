/** Campos de dirección que devuelve Nominatim (OpenStreetMap). Todos opcionales. */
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
  /** Calle o avenida con número, si lo hay: "Av. Juan Pablo II N° 123" */
  calle: string | null;
  /** Barrio o zona: "16 de Julio" */
  zona: string | null;
  ciudad: string | null;
  /** Todo junto, listo para el campo de dirección */
  texto: string;
}

/** "Municipio Nuestra Señora de La Paz" → "La Paz"; "Municipio de El Alto" → "El Alto". */
function nombreCiudad(n?: string): string | null {
  if (!n) return null;
  const sin = n.replace(/^Municipio( de)?\s+/i, '').trim();
  return /^Nuestra Señora de La Paz$/i.test(sin) ? 'La Paz' : sin;
}

/** Convierte la respuesta de OpenStreetMap en una dirección como se escribe en Bolivia. */
export function interpretarDireccion(
  a: DireccionOsm = {},
  nombreLugar?: string,
): DireccionLegible {
  const via = a.road ?? a.pedestrian ?? a.footway ?? a.path ?? null;
  const calle = via
    ? a.house_number
      ? `${via} N° ${a.house_number}`
      : via
    : nombreLugar?.trim() || null;
  const zona =
    a.neighbourhood ??
    a.suburb ??
    a.quarter ??
    a.hamlet ??
    a.city_district ??
    null;
  const ciudad = nombreCiudad(a.city ?? a.town ?? a.village ?? a.municipality);
  const partes = [
    calle,
    zona && zona !== calle ? zona : null,
    ciudad && ciudad !== zona ? ciudad : null,
  ];
  return {
    calle,
    zona,
    ciudad,
    texto: partes.filter(Boolean).join(', ') || (a.state ?? ''),
  };
}
