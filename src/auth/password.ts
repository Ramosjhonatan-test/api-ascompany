import bcrypt from 'bcryptjs';

/** Costo de bcrypt (2^12 iteraciones). */
const COSTO = 12;

/** Hash de referencia para comparar cuando el usuario no existe (mismo tiempo de respuesta). */
const HASH_FICTICIO = bcrypt.hashSync(
  'contraseña-ficticia-para-tiempo-constante',
  COSTO,
);

export const hashPassword = (plano: string) => bcrypt.hash(plano, COSTO);

/**
 * Compara siempre contra un hash, exista o no el usuario: así la respuesta tarda lo mismo
 * y no revela qué nombres de usuario existen (OWASP A07).
 */
export const verificarPassword = (plano: string, hash?: string | null) =>
  bcrypt.compare(plano, hash ?? HASH_FICTICIO).then((ok) => ok && !!hash);

/** Política mínima: 8+ caracteres, al menos una letra y un número. */
export const REGEX_PASSWORD = /^(?=.*[A-Za-zÁÉÍÓÚáéíóúÑñ])(?=.*\d).{8,72}$/;
export const MENSAJE_PASSWORD =
  'La contraseña debe tener al menos 8 caracteres, con letras y números';
