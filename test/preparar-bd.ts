import { execSync } from 'node:child_process';
import { urlBaseDatosPrueba } from './url-prueba.js';

/**
 * Prepara la base de datos de pruebas sin borrar nada: aplica las migraciones pendientes
 * y carga los catálogos (el seed es idempotente). Cada ejecución de las pruebas crea sus
 * propios datos con identificadores únicos, así que puede repetirse sin reiniciar la BD.
 */
export default function prepararBaseDatos() {
  const url = urlBaseDatosPrueba();
  if (!/_test\b/.test(url))
    throw new Error(
      'Las pruebas e2e solo se ejecutan sobre una base de datos *_test',
    );
  const env = { ...process.env, DATABASE_URL: url };
  execSync('npx prisma migrate deploy', { env, stdio: 'ignore' });
  execSync('npx tsx prisma/seed.ts', { env, stdio: 'ignore' });
}
