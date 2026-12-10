export declare const hashPassword: (plano: string) => Promise<string>;
export declare const verificarPassword: (plano: string, hash?: string | null) => Promise<boolean>;
export declare const REGEX_PASSWORD: RegExp;
export declare const MENSAJE_PASSWORD = "La contrase\u00F1a debe tener al menos 8 caracteres, con letras y n\u00FAmeros";
