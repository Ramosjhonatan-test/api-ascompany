function nombreCiudad(n) {
    if (!n)
        return null;
    const sin = n.replace(/^Municipio( de)?\s+/i, '').trim();
    return /^Nuestra Señora de La Paz$/i.test(sin) ? 'La Paz' : sin;
}
export function interpretarDireccion(a = {}, nombreLugar) {
    const via = a.road ?? a.pedestrian ?? a.footway ?? a.path ?? null;
    const calle = via
        ? a.house_number
            ? `${via} N° ${a.house_number}`
            : via
        : nombreLugar?.trim() || null;
    const zona = a.neighbourhood ??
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
//# sourceMappingURL=direccion.js.map