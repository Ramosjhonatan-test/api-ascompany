-- AlterTable
ALTER TABLE "clientes" ADD COLUMN     "latitud" DECIMAL(9,6),
ADD COLUMN     "latitud_negocio" DECIMAL(9,6),
ADD COLUMN     "longitud" DECIMAL(9,6),
ADD COLUMN     "longitud_negocio" DECIMAL(9,6);

-- AlterTable
ALTER TABLE "garantes" ADD COLUMN     "latitud" DECIMAL(9,6),
ADD COLUMN     "longitud" DECIMAL(9,6);
