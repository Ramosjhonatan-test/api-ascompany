import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import pdfmake from 'pdfmake';
import type {
  Content,
  TableCell,
  TDocumentDefinitions,
} from 'pdfmake/interfaces.js';

const require = createRequire(import.meta.url);
const Roboto = require('pdfmake/fonts/Roboto.js') as Record<
  string,
  Record<string, string>
>;
const carpetaFuentes = path.dirname(require.resolve('pdfmake/fonts/Roboto.js'));

pdfmake.addFonts(Roboto);
// Seguridad: el generador no descarga URLs ni lee archivos fuera de sus fuentes.
pdfmake.setUrlAccessPolicy(() => false);
pdfmake.setLocalAccessPolicy((ruta: string) =>
  path.resolve(ruta).startsWith(carpetaFuentes),
);

export interface Empresa {
  nombre: string;
  nit: string;
  direccion: string;
  telefono: string;
}

const AZUL = '#0f2753';
const ORO = '#c6902b';

/** Emblema de la empresa (backend/assets/logo.png), embebido en los PDF. */
const rutaLogo = path.resolve(import.meta.dirname, '../../assets/logo.png');
const LOGO = existsSync(rutaLogo)
  ? `data:image/png;base64,${readFileSync(rutaLogo).toString('base64')}`
  : null;

/** Formato boliviano: 1.234,56 */
export const bs = (v: string | number | { toString(): string }) =>
  Number(v.toString()).toLocaleString('es-BO', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

/** "2026-10-29" → "29/10/2026" */
export const fecha = (iso: string | Date | null | undefined) => {
  if (!iso) return '—';
  const s =
    typeof iso === 'string' ? iso.slice(0, 10) : iso.toISOString().slice(0, 10);
  const [a, m, d] = s.split('-');
  return `${d}/${m}/${a}`;
};

export const porcentaje = (
  v: string | number | { toString(): string },
  decimales = 2,
) =>
  `${(Number(v.toString()) * 100).toLocaleString('es-BO', { maximumFractionDigits: decimales })} %`;

export function encabezado(
  empresa: Empresa,
  titulo: string,
  subtitulo?: string,
): Content {
  return [
    {
      columns: [
        ...(LOGO
          ? [
              {
                image: LOGO,
                width: 46,
                margin: [0, 0, 10, 0] as [number, number, number, number],
              },
            ]
          : []),
        [
          { text: empresa.nombre, style: 'empresa' },
          {
            text: [
              empresa.nit && `NIT: ${empresa.nit}`,
              empresa.telefono && `Telf.: ${empresa.telefono}`,
            ]
              .filter(Boolean)
              .join('   '),
            style: 'pequeno',
          },
          empresa.direccion
            ? { text: empresa.direccion, style: 'pequeno' }
            : '',
        ],
        {
          text: `Emitido: ${new Date().toLocaleString('es-BO', { timeZone: 'America/La_Paz' })}`,
          style: 'pequeno',
          alignment: 'right',
        },
      ],
    },
    {
      canvas: [
        {
          type: 'line',
          x1: 0,
          y1: 6,
          x2: 540,
          y2: 6,
          lineWidth: 1.5,
          lineColor: ORO,
        },
      ],
    },
    { text: titulo, style: 'titulo', margin: [0, 12, 0, subtitulo ? 2 : 10] },
    subtitulo
      ? { text: subtitulo, style: 'subtitulo', margin: [0, 0, 0, 10] }
      : '',
  ];
}

/** Tabla de pares etiqueta/valor en dos columnas. */
export function datos(pares: [string, string][]): Content {
  const filas: TableCell[][] = [];
  for (let i = 0; i < pares.length; i += 2) {
    const [a, b] = [pares[i], pares[i + 1]];
    filas.push([
      { text: a[0], bold: true },
      a[1],
      b ? { text: b[0], bold: true } : '',
      b ? b[1] : '',
    ]);
  }
  return {
    table: { widths: ['auto', '*', 'auto', '*'], body: filas },
    layout: 'noBorders',
    fontSize: 9,
    margin: [0, 0, 0, 10],
  };
}

export function tabla(
  cabecera: string[],
  filas: TableCell[][],
  anchos?: (string | number)[],
  alinearDerechaDesde = 1,
): Content {
  const cab = cabecera.map((t) => ({ text: t, style: 'cabeceraTabla' }));
  const cuerpo = filas.map((f) =>
    f.map((c, i) =>
      typeof c === 'string' && i >= alinearDerechaDesde
        ? { text: c, alignment: 'right' as const }
        : c,
    ),
  );
  return {
    table: {
      headerRows: 1,
      widths: anchos ?? cabecera.map(() => '*'),
      body: [cab, ...cuerpo],
    },
    layout: {
      fillColor: (fila: number) =>
        fila === 0 ? AZUL : fila % 2 === 0 ? '#f3f6fb' : null,
      hLineColor: () => '#d0d7e2',
      vLineColor: () => '#d0d7e2',
      hLineWidth: () => 0.5,
      vLineWidth: () => 0.5,
    },
    fontSize: 8,
  };
}

export async function generarPdf(
  contenido: Content[],
  opciones: { horizontal?: boolean; titulo: string },
): Promise<Buffer> {
  const doc: TDocumentDefinitions = {
    pageSize: 'LETTER',
    pageOrientation: opciones.horizontal ? 'landscape' : 'portrait',
    pageMargins: [36, 36, 36, 40],
    info: { title: opciones.titulo, creator: 'Sistema de control financiero' },
    content: contenido,
    footer: (pagina, total) => ({
      text: `Página ${pagina} de ${total}`,
      alignment: 'center',
      fontSize: 7,
      color: '#64748b',
      margin: [0, 12, 0, 0],
    }),
    defaultStyle: { font: 'Roboto', fontSize: 9, color: '#1e293b' },
    styles: {
      empresa: { fontSize: 13, bold: true, color: AZUL },
      titulo: {
        fontSize: 14,
        bold: true,
        alignment: 'center',
        color: AZUL,
        characterSpacing: 0.5,
      },
      subtitulo: { fontSize: 9, alignment: 'center', color: '#475569' },
      pequeno: { fontSize: 7.5, color: '#475569' },
      cabeceraTabla: {
        bold: true,
        color: 'white',
        alignment: 'center',
        fontSize: 8,
      },
      seccion: { fontSize: 10, bold: true, color: AZUL, margin: [0, 10, 0, 4] },
    },
  };
  const buffer = await pdfmake.createPdf(doc).getBuffer();
  return Buffer.from(buffer);
}
