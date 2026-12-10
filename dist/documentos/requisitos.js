const CARNET = {
    tipo: 'CARNET',
    nombre: 'Fotocopia de carnet de identidad',
    obligatorio: true,
    ayuda: 'Anverso y reverso, legibles.',
};
const LUZ = {
    tipo: 'FACTURA_LUZ',
    nombre: 'Factura de luz',
    obligatorio: true,
    ayuda: 'Del domicilio declarado, de los últimos meses.',
};
const AGUA = {
    tipo: 'FACTURA_AGUA',
    nombre: 'Factura de agua',
    obligatorio: true,
    ayuda: 'Del domicilio declarado, de los últimos meses.',
};
const CROQUIS_DOM = {
    tipo: 'CROQUIS_DOMICILIO',
    nombre: 'Croquis del domicilio',
    obligatorio: true,
    ayuda: 'Con calles y referencias para llegar.',
};
const CROQUIS_NEG = {
    tipo: 'CROQUIS_NEGOCIO',
    nombre: 'Croquis del negocio',
    obligatorio: true,
    ayuda: 'Ubicación del puesto o negocio.',
};
const TITULO = {
    tipo: 'TITULO_PROPIEDAD',
    nombre: 'Título de propiedad',
    obligatorio: true,
    ayuda: 'Fotocopia del título de un inmueble o de un vehículo.',
};
const OTRO = {
    tipo: 'OTRO',
    nombre: 'Otros documentos',
    obligatorio: false,
    ayuda: 'Cualquier respaldo adicional.',
};
export const REQUISITOS = {
    cliente: [
        CARNET,
        LUZ,
        AGUA,
        CROQUIS_DOM,
        CROQUIS_NEG,
        {
            tipo: 'PATENTE_PUESTO',
            nombre: 'Patente del puesto',
            obligatorio: true,
            ayuda: 'Patente municipal del puesto o negocio.',
        },
        {
            tipo: 'RESPALDO_DEUDAS',
            nombre: 'Respaldo de otras deudas',
            obligatorio: false,
            ayuda: 'Solo si tiene deudas en otras entidades.',
        },
        TITULO,
        OTRO,
    ],
    garante: [
        CARNET,
        LUZ,
        AGUA,
        CROQUIS_DOM,
        CROQUIS_NEG,
        {
            tipo: 'PATENTE_PUESTO',
            nombre: 'Patente del puesto',
            obligatorio: false,
            ayuda: 'Si el garante tiene un puesto o negocio.',
        },
        {
            tipo: 'RESPALDO_DEUDAS',
            nombre: 'Respaldo de otras deudas',
            obligatorio: false,
            ayuda: 'Si el garante tiene otras deudas.',
        },
        TITULO,
        OTRO,
    ],
};
export function evaluarExpediente(persona, tiposSubidos) {
    const subidos = new Set(tiposSubidos);
    const obligatorios = REQUISITOS[persona].filter((r) => r.obligatorio);
    const faltantes = obligatorios
        .filter((r) => !subidos.has(r.tipo))
        .map((r) => r.nombre);
    return {
        obligatorios: obligatorios.length,
        cumplidos: obligatorios.length - faltantes.length,
        completo: faltantes.length === 0,
        faltantes,
    };
}
//# sourceMappingURL=requisitos.js.map