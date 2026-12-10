import bcrypt from 'bcryptjs';
const COSTO = 12;
const HASH_FICTICIO = bcrypt.hashSync('contraseña-ficticia-para-tiempo-constante', COSTO);
export const hashPassword = (plano) => bcrypt.hash(plano, COSTO);
export const verificarPassword = (plano, hash) => bcrypt.compare(plano, hash ?? HASH_FICTICIO).then((ok) => ok && !!hash);
export const REGEX_PASSWORD = /^(?=.*[A-Za-zÁÉÍÓÚáéíóúÑñ])(?=.*\d).{8,72}$/;
export const MENSAJE_PASSWORD = 'La contraseña debe tener al menos 8 caracteres, con letras y números';
//# sourceMappingURL=password.js.map