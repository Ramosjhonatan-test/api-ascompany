import { BitacoraService } from '../bitacora/bitacora.service.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { ActualizarUsuarioDto, CrearUsuarioDto, FiltroUsuariosDto } from './usuarios.dto.js';
export declare class UsuariosService {
    private readonly prisma;
    private readonly bitacora;
    constructor(prisma: PrismaService, bitacora: BitacoraService);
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
    asesores(): Prisma.PrismaPromise<{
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
    cambiarEstado(id: number, activo: boolean): Promise<{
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
    restablecerPassword(id: number, password: string): Promise<{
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
    permisos(): Prisma.PrismaPromise<{
        id: number;
        codigo: string;
        descripcion: string | null;
        modulo: string;
    }[]>;
    actualizarPermisosRol(rolId: number, codigos: string[]): Promise<{
        mensaje: string;
    }>;
}
