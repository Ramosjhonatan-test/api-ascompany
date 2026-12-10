import { ActualizarUsuarioDto, CrearUsuarioDto, EstadoUsuarioDto, FiltroUsuariosDto, PermisosRolDto, RestablecerPasswordDto } from './usuarios.dto.js';
import { UsuariosService } from './usuarios.service.js';
export declare class UsuariosController {
    private readonly usuarios;
    constructor(usuarios: UsuariosService);
    listar(f: FiltroUsuariosDto): Promise<{
        datos: {
            rol: {
                id: number;
                codigo: string;
                nombre: string;
            };
            id: number;
            username: string;
            nombres: string;
            apellidos: string;
            ci: string | null;
            email: string | null;
            telefono: string | null;
            activo: boolean;
            debeCambiarPassword: boolean;
            bloqueadoHasta: Date | null;
            ultimoAcceso: Date | null;
            creadoEn: Date;
        }[];
        total: number;
        pagina: number;
        porPagina: number;
        paginas: number;
    }>;
    asesores(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        rol: {
            codigo: string;
        };
        id: number;
        nombres: string;
        apellidos: string;
    }[]>;
    obtener(id: number): Promise<{
        rol: {
            id: number;
            codigo: string;
            nombre: string;
        };
        id: number;
        username: string;
        nombres: string;
        apellidos: string;
        ci: string | null;
        email: string | null;
        telefono: string | null;
        activo: boolean;
        debeCambiarPassword: boolean;
        bloqueadoHasta: Date | null;
        ultimoAcceso: Date | null;
        creadoEn: Date;
    }>;
    crear(dto: CrearUsuarioDto): Promise<{
        rol: {
            id: number;
            codigo: string;
            nombre: string;
        };
        id: number;
        username: string;
        nombres: string;
        apellidos: string;
        ci: string | null;
        email: string | null;
        telefono: string | null;
        activo: boolean;
        debeCambiarPassword: boolean;
        bloqueadoHasta: Date | null;
        ultimoAcceso: Date | null;
        creadoEn: Date;
    }>;
    actualizar(id: number, dto: ActualizarUsuarioDto): Promise<{
        rol: {
            id: number;
            codigo: string;
            nombre: string;
        };
        id: number;
        username: string;
        nombres: string;
        apellidos: string;
        ci: string | null;
        email: string | null;
        telefono: string | null;
        activo: boolean;
        debeCambiarPassword: boolean;
        bloqueadoHasta: Date | null;
        ultimoAcceso: Date | null;
        creadoEn: Date;
    }>;
    estado(id: number, dto: EstadoUsuarioDto): Promise<{
        rol: {
            id: number;
            codigo: string;
            nombre: string;
        };
        id: number;
        username: string;
        nombres: string;
        apellidos: string;
        ci: string | null;
        email: string | null;
        telefono: string | null;
        activo: boolean;
        debeCambiarPassword: boolean;
        bloqueadoHasta: Date | null;
        ultimoAcceso: Date | null;
        creadoEn: Date;
    }>;
    restablecer(id: number, dto: RestablecerPasswordDto): Promise<{
        mensaje: string;
    }>;
    roles(): Promise<{
        usuarios: number;
        permisos: string[];
        id: number;
        activo: boolean;
        codigo: string;
        nombre: string;
        descripcion: string | null;
    }[]>;
    permisos(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: number;
        codigo: string;
        descripcion: string | null;
        modulo: string;
    }[]>;
    permisosRol(id: number, dto: PermisosRolDto): Promise<{
        mensaje: string;
    }>;
}
