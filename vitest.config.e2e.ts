import os from 'node:os';
import path from 'node:path';
import { defineConfig } from 'vitest/config';
import { urlBaseDatosPrueba } from './test/url-prueba.js';

/** Base de datos exclusiva para pruebas (ascompany_test), nunca la de desarrollo. */
const DATABASE_URL = urlBaseDatosPrueba();

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
    // Los archivos subidos en las pruebas van a una carpeta temporal, no al almacén real
    env: {
      DATABASE_URL,
      NODE_ENV: 'test',
      DIRECTORIO_DOCUMENTOS: path.join(
        os.tmpdir(),
        'ascompany-documentos-prueba',
      ),
    },
    globalSetup: ['./test/preparar-bd.ts'],
    fileParallelism: false,
    testTimeout: 30_000,
    hookTimeout: 120_000,
  },
});
