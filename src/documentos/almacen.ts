import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

/** Tamaño máximo de cada archivo escaneado. */
export const TAMANO_MAXIMO = 10 * 1024 * 1024;

/** Formatos aceptados, reconocidos por su contenido (firma) y no por la extensión ni el tipo que envía el navegador. */
const FORMATOS: { mime: string; ext: string; es: (b: Buffer) => boolean }[] = [
  {
    mime: 'application/pdf',
    ext: 'pdf',
    es: (b) => b.subarray(0, 5).toString('latin1') === '%PDF-',
  },
  {
    mime: 'image/jpeg',
    ext: 'jpg',
    es: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  },
  {
    mime: 'image/png',
    ext: 'png',
    es: (b) =>
      b
        .subarray(0, 8)
        .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  },
  {
    mime: 'image/webp',
    ext: 'webp',
    es: (b) =>
      b.subarray(0, 4).toString('latin1') === 'RIFF' &&
      b.subarray(8, 12).toString('latin1') === 'WEBP',
  },
];

export function detectarFormato(contenido: Buffer) {
  return FORMATOS.find((f) => f.es(contenido)) ?? null;
}

/** Nombre original legible y seguro (sin rutas ni caracteres de control). */
export function limpiarNombre(nombre: string) {
  // multer entrega el nombre en latin1; se recupera el UTF-8 (tildes, ñ)
  const utf8 = Buffer.from(nombre, 'latin1').toString('utf8');
  const legible = utf8.includes('�') ? nombre : utf8;
  const base = legible.split(/[\\/]/).pop() ?? '';
  return (
    base
      .replace(/[\u0000-\u001f\u007f"<>|:*?]/g, '')
      .trim()
      .slice(0, 200) || 'documento'
  );
}

/** Archivos guardados en disco fuera de la carpeta pública, con nombres aleatorios. */
export class Almacen {
  readonly raiz: string;

  constructor(directorio: string) {
    this.raiz = path.resolve(directorio);
  }

  private ruta(relativa: string) {
    const completa = path.resolve(this.raiz, relativa);
    // Impide salir del almacén aunque la ruta guardada estuviera alterada
    if (!completa.startsWith(this.raiz + path.sep))
      throw new Error('Ruta de documento fuera del almacén');
    return completa;
  }

  async guardar(carpeta: string, contenido: Buffer, ext: string) {
    const relativa = `${carpeta}/${randomUUID()}.${ext}`;
    const completa = this.ruta(relativa);
    await mkdir(path.dirname(completa), { recursive: true });
    await writeFile(completa, contenido, { flag: 'wx' });
    return {
      relativa,
      sha256: createHash('sha256').update(contenido).digest('hex'),
    };
  }

  leer(relativa: string) {
    return readFile(this.ruta(relativa));
  }

  eliminar(relativa: string) {
    return rm(this.ruta(relativa), { force: true });
  }
}
