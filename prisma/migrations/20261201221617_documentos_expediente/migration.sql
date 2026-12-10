-- CreateEnum
CREATE TYPE "TipoDocumento" AS ENUM ('CARNET', 'FACTURA_LUZ', 'FACTURA_AGUA', 'CROQUIS_DOMICILIO', 'CROQUIS_NEGOCIO', 'PATENTE_PUESTO', 'RESPALDO_DEUDAS', 'TITULO_PROPIEDAD', 'OTRO');

-- CreateTable
CREATE TABLE "documentos" (
    "id" SERIAL NOT NULL,
    "cliente_id" INTEGER,
    "garante_id" INTEGER,
    "tipo" "TipoDocumento" NOT NULL,
    "nombre_original" VARCHAR(255) NOT NULL,
    "archivo" VARCHAR(120) NOT NULL,
    "mime_type" VARCHAR(60) NOT NULL,
    "tamano" INTEGER NOT NULL,
    "sha256" VARCHAR(64) NOT NULL,
    "observacion" VARCHAR(255),
    "subido_por_id" INTEGER,
    "creado_en" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "documentos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "documentos_archivo_key" ON "documentos"("archivo");

-- CreateIndex
CREATE INDEX "documentos_cliente_id_tipo_idx" ON "documentos"("cliente_id", "tipo");

-- CreateIndex
CREATE INDEX "documentos_garante_id_tipo_idx" ON "documentos"("garante_id", "tipo");

-- AddForeignKey
ALTER TABLE "documentos" ADD CONSTRAINT "documentos_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "clientes"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documentos" ADD CONSTRAINT "documentos_garante_id_fkey" FOREIGN KEY ("garante_id") REFERENCES "garantes"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documentos" ADD CONSTRAINT "documentos_subido_por_id_fkey" FOREIGN KEY ("subido_por_id") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;
