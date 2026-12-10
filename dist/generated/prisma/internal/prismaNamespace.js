import * as runtime from "@prisma/client/runtime/client";
export const PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export const PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export const PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export const PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export const PrismaClientValidationError = runtime.PrismaClientValidationError;
export const sql = runtime.sqltag;
export const empty = runtime.empty;
export const join = runtime.join;
export const raw = runtime.raw;
export const Sql = runtime.Sql;
export const Decimal = runtime.Decimal;
export const getExtensionContext = runtime.Extensions.getExtensionContext;
export const prismaVersion = {
    client: "7.10.1",
    engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
};
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    Rol: 'Rol',
    Permiso: 'Permiso',
    RolPermiso: 'RolPermiso',
    Usuario: 'Usuario',
    Bitacora: 'Bitacora',
    Cliente: 'Cliente',
    Garante: 'Garante',
    Documento: 'Documento',
    EvaluacionCrediticia: 'EvaluacionCrediticia',
    Producto: 'Producto',
    Prestamo: 'Prestamo',
    PrestamoGarante: 'PrestamoGarante',
    Cuota: 'Cuota',
    Pago: 'Pago',
    PagoDetalle: 'PagoDetalle',
    GestionCobranza: 'GestionCobranza',
    Feriado: 'Feriado',
    TramoMora: 'TramoMora',
    CategoriaCartera: 'CategoriaCartera',
    Parametro: 'Parametro'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const RolScalarFieldEnum = {
    id: 'id',
    codigo: 'codigo',
    nombre: 'nombre',
    descripcion: 'descripcion',
    activo: 'activo'
};
export const PermisoScalarFieldEnum = {
    id: 'id',
    codigo: 'codigo',
    modulo: 'modulo',
    descripcion: 'descripcion'
};
export const RolPermisoScalarFieldEnum = {
    rolId: 'rolId',
    permisoId: 'permisoId'
};
export const UsuarioScalarFieldEnum = {
    id: 'id',
    username: 'username',
    passwordHash: 'passwordHash',
    nombres: 'nombres',
    apellidos: 'apellidos',
    ci: 'ci',
    email: 'email',
    telefono: 'telefono',
    rolId: 'rolId',
    activo: 'activo',
    debeCambiarPassword: 'debeCambiarPassword',
    intentosFallidos: 'intentosFallidos',
    bloqueadoHasta: 'bloqueadoHasta',
    ultimoAcceso: 'ultimoAcceso',
    creadoEn: 'creadoEn',
    actualizadoEn: 'actualizadoEn'
};
export const BitacoraScalarFieldEnum = {
    id: 'id',
    usuarioId: 'usuarioId',
    accion: 'accion',
    entidad: 'entidad',
    entidadId: 'entidadId',
    detalle: 'detalle',
    ip: 'ip',
    userAgent: 'userAgent',
    fecha: 'fecha'
};
export const ClienteScalarFieldEnum = {
    id: 'id',
    ci: 'ci',
    complemento: 'complemento',
    expedido: 'expedido',
    nombres: 'nombres',
    apellidoPaterno: 'apellidoPaterno',
    apellidoMaterno: 'apellidoMaterno',
    fechaNacimiento: 'fechaNacimiento',
    sexo: 'sexo',
    estadoCivil: 'estadoCivil',
    celular: 'celular',
    telefono: 'telefono',
    email: 'email',
    direccion: 'direccion',
    zona: 'zona',
    actividadEconomica: 'actividadEconomica',
    direccionNegocio: 'direccionNegocio',
    latitud: 'latitud',
    longitud: 'longitud',
    latitudNegocio: 'latitudNegocio',
    longitudNegocio: 'longitudNegocio',
    referencia: 'referencia',
    observaciones: 'observaciones',
    activo: 'activo',
    registradoPorId: 'registradoPorId',
    creadoEn: 'creadoEn',
    actualizadoEn: 'actualizadoEn'
};
export const GaranteScalarFieldEnum = {
    id: 'id',
    ci: 'ci',
    complemento: 'complemento',
    expedido: 'expedido',
    nombres: 'nombres',
    apellidoPaterno: 'apellidoPaterno',
    apellidoMaterno: 'apellidoMaterno',
    fechaNacimiento: 'fechaNacimiento',
    celular: 'celular',
    telefono: 'telefono',
    direccion: 'direccion',
    latitud: 'latitud',
    longitud: 'longitud',
    ocupacion: 'ocupacion',
    ingresoMensual: 'ingresoMensual',
    observaciones: 'observaciones',
    activo: 'activo',
    creadoEn: 'creadoEn',
    actualizadoEn: 'actualizadoEn'
};
export const DocumentoScalarFieldEnum = {
    id: 'id',
    clienteId: 'clienteId',
    garanteId: 'garanteId',
    tipo: 'tipo',
    nombreOriginal: 'nombreOriginal',
    archivo: 'archivo',
    mimeType: 'mimeType',
    tamano: 'tamano',
    sha256: 'sha256',
    observacion: 'observacion',
    subidoPorId: 'subidoPorId',
    creadoEn: 'creadoEn'
};
export const EvaluacionCrediticiaScalarFieldEnum = {
    id: 'id',
    clienteId: 'clienteId',
    fecha: 'fecha',
    ventasMensuales: 'ventasMensuales',
    costoVentas: 'costoVentas',
    gastosOperativos: 'gastosOperativos',
    gastosFamiliares: 'gastosFamiliares',
    otrosIngresos: 'otrosIngresos',
    otrasDeudas: 'otrasDeudas',
    saldoDisponible: 'saldoDisponible',
    margenSeguridad: 'margenSeguridad',
    capacidadPago: 'capacidadPago',
    observaciones: 'observaciones',
    evaluadoPorId: 'evaluadoPorId'
};
export const ProductoScalarFieldEnum = {
    id: 'id',
    codigo: 'codigo',
    nombre: 'nombre',
    descripcion: 'descripcion',
    montoMinimo: 'montoMinimo',
    montoMaximo: 'montoMaximo',
    plazoMinimo: 'plazoMinimo',
    plazoMaximo: 'plazoMaximo',
    tasaMensualDefecto: 'tasaMensualDefecto',
    sistemaDefecto: 'sistemaDefecto',
    activo: 'activo'
};
export const PrestamoScalarFieldEnum = {
    id: 'id',
    numero: 'numero',
    clienteId: 'clienteId',
    productoId: 'productoId',
    evaluacionId: 'evaluacionId',
    asesorId: 'asesorId',
    aprobadoPorId: 'aprobadoPorId',
    prestamoOrigenId: 'prestamoOrigenId',
    monto: 'monto',
    tasaMensual: 'tasaMensual',
    tasaAdicional: 'tasaAdicional',
    costoFijoTotal: 'costoFijoTotal',
    frecuencia: 'frecuencia',
    numeroCuotas: 'numeroCuotas',
    sistema: 'sistema',
    destino: 'destino',
    fechaSolicitud: 'fechaSolicitud',
    fechaAprobacion: 'fechaAprobacion',
    fechaDesembolso: 'fechaDesembolso',
    fechaPrimeraCuota: 'fechaPrimeraCuota',
    totalInteres: 'totalInteres',
    totalCostos: 'totalCostos',
    totalPagar: 'totalPagar',
    saldoCapital: 'saldoCapital',
    numeroReprogramaciones: 'numeroReprogramaciones',
    estado: 'estado',
    observaciones: 'observaciones',
    creadoEn: 'creadoEn',
    actualizadoEn: 'actualizadoEn'
};
export const PrestamoGaranteScalarFieldEnum = {
    prestamoId: 'prestamoId',
    garanteId: 'garanteId',
    relacion: 'relacion'
};
export const CuotaScalarFieldEnum = {
    id: 'id',
    prestamoId: 'prestamoId',
    numero: 'numero',
    fechaVencimiento: 'fechaVencimiento',
    capital: 'capital',
    interes: 'interes',
    costoAdicional: 'costoAdicional',
    total: 'total',
    saldoCapital: 'saldoCapital',
    capitalPagado: 'capitalPagado',
    interesPagado: 'interesPagado',
    costoPagado: 'costoPagado',
    moraPagada: 'moraPagada',
    fechaPagoTotal: 'fechaPagoTotal',
    estado: 'estado'
};
export const PagoScalarFieldEnum = {
    id: 'id',
    numeroRecibo: 'numeroRecibo',
    prestamoId: 'prestamoId',
    fecha: 'fecha',
    montoTotal: 'montoTotal',
    aplicadoMora: 'aplicadoMora',
    aplicadoInteres: 'aplicadoInteres',
    aplicadoCosto: 'aplicadoCosto',
    aplicadoCapital: 'aplicadoCapital',
    metodo: 'metodo',
    referencia: 'referencia',
    observaciones: 'observaciones',
    registradoPorId: 'registradoPorId',
    anulado: 'anulado',
    anuladoPorId: 'anuladoPorId',
    motivoAnulacion: 'motivoAnulacion',
    creadoEn: 'creadoEn'
};
export const PagoDetalleScalarFieldEnum = {
    id: 'id',
    pagoId: 'pagoId',
    cuotaId: 'cuotaId',
    mora: 'mora',
    interes: 'interes',
    costo: 'costo',
    capital: 'capital'
};
export const GestionCobranzaScalarFieldEnum = {
    id: 'id',
    prestamoId: 'prestamoId',
    cuotaId: 'cuotaId',
    usuarioId: 'usuarioId',
    fecha: 'fecha',
    tipo: 'tipo',
    resultado: 'resultado',
    fechaCompromiso: 'fechaCompromiso',
    montoCompromiso: 'montoCompromiso',
    observaciones: 'observaciones'
};
export const FeriadoScalarFieldEnum = {
    id: 'id',
    fecha: 'fecha',
    descripcion: 'descripcion'
};
export const TramoMoraScalarFieldEnum = {
    id: 'id',
    diasDesde: 'diasDesde',
    diasHasta: 'diasHasta',
    tasaAnual: 'tasaAnual',
    activo: 'activo'
};
export const CategoriaCarteraScalarFieldEnum = {
    id: 'id',
    codigo: 'codigo',
    nombre: 'nombre',
    diasDesde: 'diasDesde',
    diasHasta: 'diasHasta',
    orden: 'orden'
};
export const ParametroScalarFieldEnum = {
    clave: 'clave',
    valor: 'valor',
    descripcion: 'descripcion'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const NullableJsonNullValueInput = {
    DbNull: DbNull,
    JsonNull: JsonNull
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
export const JsonNullValueFilter = {
    DbNull: DbNull,
    JsonNull: JsonNull,
    AnyNull: AnyNull
};
export const defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map