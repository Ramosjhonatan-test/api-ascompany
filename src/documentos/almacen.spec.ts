import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AlmacenBlob, AlmacenDisco, crearAlmacen } from './almacen.js';

describe('crearAlmacen', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('usa el disco si no hay un almacén de Vercel Blob conectado', () => {
    vi.stubEnv('BLOB_READ_WRITE_TOKEN', '');
    vi.stubEnv('BLOB_STORE_ID', '');
    expect(crearAlmacen('almacen/documentos')).toBeInstanceOf(AlmacenDisco);
  });

  it('usa Vercel Blob con la credencial estática', () => {
    vi.stubEnv('BLOB_READ_WRITE_TOKEN', 'vercel_blob_rw_x');
    expect(crearAlmacen('almacen/documentos')).toBeInstanceOf(AlmacenBlob);
  });

  it('usa Vercel Blob con la conexión OIDC del proyecto', () => {
    vi.stubEnv('BLOB_READ_WRITE_TOKEN', '');
    vi.stubEnv('BLOB_STORE_ID', 'store_x');
    vi.stubEnv('VERCEL_OIDC_TOKEN', 'oidc');
    expect(crearAlmacen('almacen/documentos')).toBeInstanceOf(AlmacenBlob);
  });
});

describe('AlmacenDisco', () => {
  it('guarda, lee y elimina sin salir de su carpeta', async () => {
    const dir = await mkdtemp(path.join(os.tmpdir(), 'almacen-'));
    try {
      const a = new AlmacenDisco(dir);
      const { relativa, sha256 } = await a.guardar(
        'clientes/1',
        Buffer.from('%PDF-1.7'),
        'pdf',
      );
      expect(relativa).toMatch(/^clientes\/1\/[\w-]+\.pdf$/);
      expect(sha256).toHaveLength(64);
      expect((await a.leer(relativa)).toString()).toBe('%PDF-1.7');
      await a.eliminar(relativa);
      await expect(a.leer(relativa)).rejects.toThrow();
      await expect(a.leer('../fuera.pdf')).rejects.toThrow(/fuera del almacén/);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });
});
