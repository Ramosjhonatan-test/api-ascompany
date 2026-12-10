-- Cada documento pertenece exactamente a un cliente o a un garante
ALTER TABLE "documentos" ADD CONSTRAINT "documentos_un_propietario"
  CHECK (("cliente_id" IS NULL) <> ("garante_id" IS NULL));
