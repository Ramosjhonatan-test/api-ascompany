-- CreateEnum
CREATE TYPE "Frecuencia" AS ENUM ('DIARIA', 'SEMANAL', 'QUINCENAL', 'MENSUAL', 'BIMESTRAL', 'TRIMESTRAL', 'CUATRIMESTRAL', 'SEMESTRAL', 'ANUAL');

-- CreateEnum
CREATE TYPE "SistemaAmortizacion" AS ENUM ('FRANCES', 'ALEMAN', 'CRECIENTE');

-- CreateEnum
CREATE TYPE "EstadoPrestamo" AS ENUM ('SOLICITADO', 'APROBADO', 'RECHAZADO', 'VIGENTE', 'CANCELADO', 'REPROGRAMADO', 'CASTIGADO', 'ANULADO');

-- CreateEnum
CREATE TYPE "EstadoCuota" AS ENUM ('PENDIENTE', 'PARCIAL', 'PAGADA', 'REPROGRAMADA');

-- CreateEnum
CREATE TYPE "MetodoPago" AS ENUM ('EFECTIVO', 'TRANSFERENCIA', 'QR', 'DEPOSITO');

-- CreateEnum
CREATE TYPE "TipoGestion" AS ENUM ('LLAMADA', 'MENSAJE', 'VISITA', 'NOTIFICACION', 'ACUERDO_PAGO', 'PROCESO_JUDICIAL');

-- CreateEnum
CREATE TYPE "ResultadoGestion" AS ENUM ('CONTACTADO', 'NO_CONTACTADO', 'PROMESA_PAGO', 'PAGO_REALIZADO', 'RENUENTE', 'OTRO');

-- CreateTable
CREATE TABLE "roles" (
    "id" SERIAL NOT NULL,
    "codigo" VARCHAR(40) NOT NULL,
    "nombre" VARCHAR(80) NOT NULL,
    "descripcion" VARCHAR(255),
    "activo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "permisos" (
    "id" SERIAL NOT NULL,
    "codigo" VARCHAR(60) NOT NULL,
    "modulo" VARCHAR(40) NOT NULL,
    "descripcion" VARCHAR(255),

    CONSTRAINT "permisos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "roles_permisos" (
    "rol_id" INTEGER NOT NULL,
    "permiso_id" INTEGER NOT NULL,

    CONSTRAINT "roles_permisos_pkey" PRIMARY KEY ("rol_id","permiso_id")
);

-- CreateTable
CREATE TABLE "usuarios" (
    "id" SERIAL NOT NULL,
    "username" VARCHAR(40) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "nombres" VARCHAR(80) NOT NULL,
    "apellidos" VARCHAR(80) NOT NULL,
    "ci" VARCHAR(20),
    "email" VARCHAR(120),
    "telefono" VARCHAR(20),
    "rol_id" INTEGER NOT NULL,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "intentos_fallidos" INTEGER NOT NULL DEFAULT 0,
    "bloqueado_hasta" TIMESTAMPTZ(3),
    "ultimo_acceso" TIMESTAMPTZ(3),
    "creado_en" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizado_en" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bitacora" (
    "id" BIGSERIAL NOT NULL,
    "usuario_id" INTEGER,
    "accion" VARCHAR(40) NOT NULL,
    "entidad" VARCHAR(40) NOT NULL,
    "entidad_id" VARCHAR(40),
    "detalle" JSONB,
    "ip" VARCHAR(64),
    "user_agent" VARCHAR(255),
    "fecha" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "bitacora_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "clientes" (
    "id" SERIAL NOT NULL,
    "ci" VARCHAR(20) NOT NULL,
    "complemento" VARCHAR(5) NOT NULL DEFAULT '',
    "expedido" VARCHAR(5),
    "nombres" VARCHAR(80) NOT NULL,
    "apellido_paterno" VARCHAR(60),
    "apellido_materno" VARCHAR(60),
    "fecha_nacimiento" DATE NOT NULL,
    "sexo" VARCHAR(1),
    "estado_civil" VARCHAR(20),
    "celular" VARCHAR(20),
    "telefono" VARCHAR(20),
    "email" VARCHAR(120),
    "direccion" VARCHAR(255),
    "zona" VARCHAR(80),
    "actividad_economica" VARCHAR(120),
    "direccion_negocio" VARCHAR(255),
    "referencia" VARCHAR(255),
    "observaciones" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "registrado_por_id" INTEGER,
    "creado_en" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizado_en" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "clientes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "garantes" (
    "id" SERIAL NOT NULL,
    "ci" VARCHAR(20) NOT NULL,
    "complemento" VARCHAR(5) NOT NULL DEFAULT '',
    "expedido" VARCHAR(5),
    "nombres" VARCHAR(80) NOT NULL,
    "apellido_paterno" VARCHAR(60),
    "apellido_materno" VARCHAR(60),
    "fecha_nacimiento" DATE,
    "celular" VARCHAR(20),
    "telefono" VARCHAR(20),
    "direccion" VARCHAR(255),
    "ocupacion" VARCHAR(120),
    "ingreso_mensual" DECIMAL(14,2),
    "observaciones" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "creado_en" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizado_en" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "garantes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "evaluaciones_crediticias" (
    "id" SERIAL NOT NULL,
    "cliente_id" INTEGER NOT NULL,
    "fecha" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ventas_mensuales" DECIMAL(14,2) NOT NULL,
    "costo_ventas" DECIMAL(14,2) NOT NULL,
    "gastos_operativos" DECIMAL(14,2) NOT NULL,
    "gastos_familiares" DECIMAL(14,2) NOT NULL,
    "otros_ingresos" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "otras_deudas" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "saldo_disponible" DECIMAL(14,2) NOT NULL,
    "margen_seguridad" DECIMAL(5,4) NOT NULL DEFAULT 0.20,
    "capacidad_pago" DECIMAL(14,2) NOT NULL,
    "observaciones" TEXT,
    "evaluado_por_id" INTEGER NOT NULL,

    CONSTRAINT "evaluaciones_crediticias_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "productos" (
    "id" SERIAL NOT NULL,
    "codigo" VARCHAR(10) NOT NULL,
    "nombre" VARCHAR(80) NOT NULL,
    "descripcion" VARCHAR(255),
    "monto_minimo" DECIMAL(14,2),
    "monto_maximo" DECIMAL(14,2),
    "plazo_minimo" INTEGER,
    "plazo_maximo" INTEGER,
    "tasa_mensual_defecto" DECIMAL(9,6),
    "sistema_defecto" "SistemaAmortizacion" NOT NULL DEFAULT 'FRANCES',
    "activo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "productos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "prestamos" (
    "id" SERIAL NOT NULL,
    "numero" VARCHAR(30) NOT NULL,
    "cliente_id" INTEGER NOT NULL,
    "producto_id" INTEGER NOT NULL,
    "evaluacion_id" INTEGER,
    "asesor_id" INTEGER NOT NULL,
    "aprobado_por_id" INTEGER,
    "prestamo_origen_id" INTEGER,
    "monto" DECIMAL(14,2) NOT NULL,
    "tasa_mensual" DECIMAL(9,6) NOT NULL,
    "tasa_adicional" DECIMAL(9,6) NOT NULL DEFAULT 0,
    "costo_fijo_total" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "frecuencia" "Frecuencia" NOT NULL,
    "numero_cuotas" INTEGER NOT NULL,
    "sistema" "SistemaAmortizacion" NOT NULL,
    "destino" VARCHAR(255),
    "fecha_solicitud" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fecha_aprobacion" TIMESTAMPTZ(3),
    "fecha_desembolso" DATE,
    "fecha_primera_cuota" DATE,
    "total_interes" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "total_costos" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "total_pagar" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "saldo_capital" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "estado" "EstadoPrestamo" NOT NULL DEFAULT 'SOLICITADO',
    "observaciones" TEXT,
    "creado_en" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizado_en" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "prestamos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "prestamos_garantes" (
    "prestamo_id" INTEGER NOT NULL,
    "garante_id" INTEGER NOT NULL,
    "relacion" VARCHAR(60),

    CONSTRAINT "prestamos_garantes_pkey" PRIMARY KEY ("prestamo_id","garante_id")
);

-- CreateTable
CREATE TABLE "cuotas" (
    "id" SERIAL NOT NULL,
    "prestamo_id" INTEGER NOT NULL,
    "numero" INTEGER NOT NULL,
    "fecha_vencimiento" DATE NOT NULL,
    "capital" DECIMAL(14,2) NOT NULL,
    "interes" DECIMAL(14,2) NOT NULL,
    "costo_adicional" DECIMAL(14,2) NOT NULL,
    "total" DECIMAL(14,2) NOT NULL,
    "saldo_capital" DECIMAL(14,2) NOT NULL,
    "capital_pagado" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "interes_pagado" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "costo_pagado" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "mora_pagada" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "fecha_pago_total" DATE,
    "estado" "EstadoCuota" NOT NULL DEFAULT 'PENDIENTE',

    CONSTRAINT "cuotas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pagos" (
    "id" SERIAL NOT NULL,
    "numero_recibo" VARCHAR(30) NOT NULL,
    "prestamo_id" INTEGER NOT NULL,
    "fecha" DATE NOT NULL,
    "monto_total" DECIMAL(14,2) NOT NULL,
    "aplicado_mora" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "aplicado_interes" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "aplicado_costo" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "aplicado_capital" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "metodo" "MetodoPago" NOT NULL DEFAULT 'EFECTIVO',
    "referencia" VARCHAR(80),
    "observaciones" TEXT,
    "registrado_por_id" INTEGER NOT NULL,
    "anulado" BOOLEAN NOT NULL DEFAULT false,
    "anulado_por_id" INTEGER,
    "motivo_anulacion" VARCHAR(255),
    "creado_en" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pagos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pagos_detalle" (
    "id" SERIAL NOT NULL,
    "pago_id" INTEGER NOT NULL,
    "cuota_id" INTEGER NOT NULL,
    "mora" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "interes" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "costo" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "capital" DECIMAL(14,2) NOT NULL DEFAULT 0,

    CONSTRAINT "pagos_detalle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gestiones_cobranza" (
    "id" SERIAL NOT NULL,
    "prestamo_id" INTEGER NOT NULL,
    "cuota_id" INTEGER,
    "usuario_id" INTEGER NOT NULL,
    "fecha" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tipo" "TipoGestion" NOT NULL,
    "resultado" "ResultadoGestion" NOT NULL,
    "fecha_compromiso" DATE,
    "monto_compromiso" DECIMAL(14,2),
    "observaciones" TEXT,

    CONSTRAINT "gestiones_cobranza_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "feriados" (
    "id" SERIAL NOT NULL,
    "fecha" DATE NOT NULL,
    "descripcion" VARCHAR(120) NOT NULL,

    CONSTRAINT "feriados_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tramos_mora" (
    "id" SERIAL NOT NULL,
    "dias_desde" INTEGER NOT NULL,
    "dias_hasta" INTEGER,
    "tasa_anual" DECIMAL(9,6) NOT NULL,
    "activo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "tramos_mora_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "categorias_cartera" (
    "id" SERIAL NOT NULL,
    "codigo" VARCHAR(20) NOT NULL,
    "nombre" VARCHAR(40) NOT NULL,
    "dias_desde" INTEGER NOT NULL,
    "dias_hasta" INTEGER,
    "orden" INTEGER NOT NULL,

    CONSTRAINT "categorias_cartera_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "parametros" (
    "clave" VARCHAR(60) NOT NULL,
    "valor" VARCHAR(255) NOT NULL,
    "descripcion" VARCHAR(255),

    CONSTRAINT "parametros_pkey" PRIMARY KEY ("clave")
);

-- CreateIndex
CREATE UNIQUE INDEX "roles_codigo_key" ON "roles"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "permisos_codigo_key" ON "permisos"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_username_key" ON "usuarios"("username");

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_ci_key" ON "usuarios"("ci");

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_email_key" ON "usuarios"("email");

-- CreateIndex
CREATE INDEX "bitacora_entidad_entidad_id_idx" ON "bitacora"("entidad", "entidad_id");

-- CreateIndex
CREATE INDEX "bitacora_usuario_id_fecha_idx" ON "bitacora"("usuario_id", "fecha");

-- CreateIndex
CREATE INDEX "bitacora_fecha_idx" ON "bitacora"("fecha");

-- CreateIndex
CREATE INDEX "clientes_apellido_paterno_nombres_idx" ON "clientes"("apellido_paterno", "nombres");

-- CreateIndex
CREATE UNIQUE INDEX "clientes_ci_complemento_key" ON "clientes"("ci", "complemento");

-- CreateIndex
CREATE UNIQUE INDEX "garantes_ci_complemento_key" ON "garantes"("ci", "complemento");

-- CreateIndex
CREATE INDEX "evaluaciones_crediticias_cliente_id_idx" ON "evaluaciones_crediticias"("cliente_id");

-- CreateIndex
CREATE UNIQUE INDEX "productos_codigo_key" ON "productos"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "prestamos_numero_key" ON "prestamos"("numero");

-- CreateIndex
CREATE INDEX "prestamos_cliente_id_idx" ON "prestamos"("cliente_id");

-- CreateIndex
CREATE INDEX "prestamos_estado_idx" ON "prestamos"("estado");

-- CreateIndex
CREATE INDEX "prestamos_asesor_id_idx" ON "prestamos"("asesor_id");

-- CreateIndex
CREATE INDEX "cuotas_fecha_vencimiento_estado_idx" ON "cuotas"("fecha_vencimiento", "estado");

-- CreateIndex
CREATE UNIQUE INDEX "cuotas_prestamo_id_numero_key" ON "cuotas"("prestamo_id", "numero");

-- CreateIndex
CREATE UNIQUE INDEX "pagos_numero_recibo_key" ON "pagos"("numero_recibo");

-- CreateIndex
CREATE INDEX "pagos_prestamo_id_fecha_idx" ON "pagos"("prestamo_id", "fecha");

-- CreateIndex
CREATE INDEX "pagos_fecha_idx" ON "pagos"("fecha");

-- CreateIndex
CREATE INDEX "pagos_detalle_cuota_id_idx" ON "pagos_detalle"("cuota_id");

-- CreateIndex
CREATE INDEX "gestiones_cobranza_prestamo_id_fecha_idx" ON "gestiones_cobranza"("prestamo_id", "fecha");

-- CreateIndex
CREATE UNIQUE INDEX "feriados_fecha_key" ON "feriados"("fecha");

-- CreateIndex
CREATE UNIQUE INDEX "categorias_cartera_codigo_key" ON "categorias_cartera"("codigo");

-- AddForeignKey
ALTER TABLE "roles_permisos" ADD CONSTRAINT "roles_permisos_rol_id_fkey" FOREIGN KEY ("rol_id") REFERENCES "roles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "roles_permisos" ADD CONSTRAINT "roles_permisos_permiso_id_fkey" FOREIGN KEY ("permiso_id") REFERENCES "permisos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "usuarios" ADD CONSTRAINT "usuarios_rol_id_fkey" FOREIGN KEY ("rol_id") REFERENCES "roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bitacora" ADD CONSTRAINT "bitacora_usuario_id_fkey" FOREIGN KEY ("usuario_id") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clientes" ADD CONSTRAINT "clientes_registrado_por_id_fkey" FOREIGN KEY ("registrado_por_id") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "evaluaciones_crediticias" ADD CONSTRAINT "evaluaciones_crediticias_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "clientes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "evaluaciones_crediticias" ADD CONSTRAINT "evaluaciones_crediticias_evaluado_por_id_fkey" FOREIGN KEY ("evaluado_por_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prestamos" ADD CONSTRAINT "prestamos_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "clientes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prestamos" ADD CONSTRAINT "prestamos_producto_id_fkey" FOREIGN KEY ("producto_id") REFERENCES "productos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prestamos" ADD CONSTRAINT "prestamos_evaluacion_id_fkey" FOREIGN KEY ("evaluacion_id") REFERENCES "evaluaciones_crediticias"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prestamos" ADD CONSTRAINT "prestamos_asesor_id_fkey" FOREIGN KEY ("asesor_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prestamos" ADD CONSTRAINT "prestamos_aprobado_por_id_fkey" FOREIGN KEY ("aprobado_por_id") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prestamos" ADD CONSTRAINT "prestamos_prestamo_origen_id_fkey" FOREIGN KEY ("prestamo_origen_id") REFERENCES "prestamos"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prestamos_garantes" ADD CONSTRAINT "prestamos_garantes_prestamo_id_fkey" FOREIGN KEY ("prestamo_id") REFERENCES "prestamos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prestamos_garantes" ADD CONSTRAINT "prestamos_garantes_garante_id_fkey" FOREIGN KEY ("garante_id") REFERENCES "garantes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cuotas" ADD CONSTRAINT "cuotas_prestamo_id_fkey" FOREIGN KEY ("prestamo_id") REFERENCES "prestamos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pagos" ADD CONSTRAINT "pagos_prestamo_id_fkey" FOREIGN KEY ("prestamo_id") REFERENCES "prestamos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pagos" ADD CONSTRAINT "pagos_registrado_por_id_fkey" FOREIGN KEY ("registrado_por_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pagos" ADD CONSTRAINT "pagos_anulado_por_id_fkey" FOREIGN KEY ("anulado_por_id") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pagos_detalle" ADD CONSTRAINT "pagos_detalle_pago_id_fkey" FOREIGN KEY ("pago_id") REFERENCES "pagos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pagos_detalle" ADD CONSTRAINT "pagos_detalle_cuota_id_fkey" FOREIGN KEY ("cuota_id") REFERENCES "cuotas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gestiones_cobranza" ADD CONSTRAINT "gestiones_cobranza_prestamo_id_fkey" FOREIGN KEY ("prestamo_id") REFERENCES "prestamos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gestiones_cobranza" ADD CONSTRAINT "gestiones_cobranza_cuota_id_fkey" FOREIGN KEY ("cuota_id") REFERENCES "cuotas"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gestiones_cobranza" ADD CONSTRAINT "gestiones_cobranza_usuario_id_fkey" FOREIGN KEY ("usuario_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
