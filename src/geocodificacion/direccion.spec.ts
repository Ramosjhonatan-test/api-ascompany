import { interpretarDireccion } from './direccion.js';

describe('Dirección legible desde OpenStreetMap', () => {
  it('arma calle con número, zona y ciudad', () => {
    const d = interpretarDireccion({
      road: 'Avenida Juan Pablo II',
      house_number: '123',
      suburb: '16 de Julio',
      city: 'El Alto',
      state: 'La Paz',
    });
    expect(d).toEqual({
      calle: 'Avenida Juan Pablo II N° 123',
      zona: '16 de Julio',
      ciudad: 'El Alto',
      texto: 'Avenida Juan Pablo II N° 123, 16 de Julio, El Alto',
    });
  });

  it('prefiere el barrio a la zona más amplia y usa el lugar si no hay calle', () => {
    const d = interpretarDireccion(
      { neighbourhood: 'Villa Dolores', suburb: 'Distrito 1', town: 'El Alto' },
      'Plaza Juana Azurduy',
    );
    expect(d.calle).toBe('Plaza Juana Azurduy');
    expect(d.zona).toBe('Villa Dolores');
    expect(d.texto).toBe('Plaza Juana Azurduy, Villa Dolores, El Alto');
  });

  it('no repite nombres ni deja comas sueltas', () => {
    expect(
      interpretarDireccion({
        road: 'Calle 5',
        city: 'El Alto',
        city_district: 'El Alto',
      }).texto,
    ).toBe('Calle 5, El Alto');
    expect(interpretarDireccion({ state: 'La Paz' }).texto).toBe('La Paz');
    expect(interpretarDireccion().texto).toBe('');
  });

  it('simplifica el nombre oficial del municipio', () => {
    expect(
      interpretarDireccion({
        suburb: 'Sopocachi',
        city: 'Municipio Nuestra Señora de La Paz',
      }).ciudad,
    ).toBe('La Paz');
    expect(interpretarDireccion({ city: 'Municipio de El Alto' }).ciudad).toBe(
      'El Alto',
    );
  });
});
