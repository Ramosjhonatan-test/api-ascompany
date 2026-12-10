import 'dotenv/config';

/**
 * URL de la base de datos de pruebas: TEST_DATABASE_URL si existe; si no, la DATABASE_URL del .env
 * con la base cambiada a "ascompany_test". Así ninguna contraseña queda escrita en el código.
 */
export function urlBaseDatosPrueba(): string {
  const explicita = process.env.TEST_DATABASE_URL;
  if (explicita) return explicita;
  const dev = process.env.DATABASE_URL;
  if (!dev)
    throw new Error(
      'Defina DATABASE_URL en backend/.env o TEST_DATABASE_URL para las pruebas e2e',
    );
  const url = new URL(dev);
  url.pathname = '/ascompany_test';
  return url.toString();
}
