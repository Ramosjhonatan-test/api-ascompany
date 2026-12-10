import { detectarFormato, limpiarNombre } from './almacen.js';
import { evaluarExpediente, REQUISITOS } from './requisitos.js';

describe('Documentos del expediente', () => {
  it('reconoce PDF e imágenes por su contenido', () => {
    expect(detectarFormato(Buffer.from('%PDF-1.7 ...'))?.mime).toBe(
      'application/pdf',
    );
    expect(
      detectarFormato(Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0]))?.mime,
    ).toBe('image/jpeg');
    expect(
      detectarFormato(
        Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      )?.mime,
    ).toBe('image/png');
    expect(detectarFormato(Buffer.from('RIFF\0\0\0\0WEBPVP8 '))?.mime).toBe(
      'image/webp',
    );
    expect(detectarFormato(Buffer.from('<html><script>'))).toBeNull();
    expect(detectarFormato(Buffer.from('MZ\x90\0'))).toBeNull();
  });

  it('limpia el nombre original: sin rutas, recupera tildes', () => {
    expect(limpiarNombre(String.raw`..\..\windows\carnet.pdf`)).toBe(
      'carnet.pdf',
    );
    expect(limpiarNombre('../../etc/passwd')).toBe('passwd');
    expect(
      limpiarNombre(
        Buffer.from('croquis señora.jpg', 'utf8').toString('latin1'),
      ),
    ).toBe('croquis señora.jpg');
    expect(limpiarNombre('a<b>"c".png')).toBe('abc.png');
    expect(limpiarNombre('')).toBe('documento');
  });

  it('el cliente debe presentar la patente; para el garante es opcional', () => {
    const patente = (p: 'cliente' | 'garante') =>
      REQUISITOS[p].find((r) => r.tipo === 'PATENTE_PUESTO')!.obligatorio;
    expect(patente('cliente')).toBe(true);
    expect(patente('garante')).toBe(false);
  });

  it('el expediente está completo solo con todos los obligatorios', () => {
    const obligatorios = REQUISITOS.cliente
      .filter((r) => r.obligatorio)
      .map((r) => r.tipo);
    expect(evaluarExpediente('cliente', ['CARNET', 'OTRO'])).toMatchObject({
      cumplidos: 1,
      completo: false,
    });
    const r = evaluarExpediente('cliente', obligatorios);
    expect(r).toMatchObject({
      completo: true,
      faltantes: [],
      cumplidos: obligatorios.length,
    });
    // Los opcionales no hacen falta
    expect(obligatorios).not.toContain('RESPALDO_DEUDAS');
  });
});
