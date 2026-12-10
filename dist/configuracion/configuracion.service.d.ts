import { BitacoraService } from '../bitacora/bitacora.service.js';
import type { CategoriaCartera, OpcionesCalendario, TramoMora } from '../calculos/index.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { ActualizarProductoDto, CrearFeriadoDto, CrearProductoDto, TramoMoraDto } from './configuracion.dto.js';
export declare class ConfiguracionService {
    private readonly prisma;
    private readonly bitacora;
    constructor(prisma: PrismaService, bitacora: BitacoraService);
    parametro(clave: string, porDefecto: string): Promise<string>;
    tramosMora(): Promise<TramoMora[]>;
    categoriasCartera(): Promise<CategoriaCartera[]>;
    calendario(): Promise<OpcionesCalendario>;
    reglasMora(): Promise<{
        tramos: TramoMora[];
        categorias: CategoriaCartera[];
        baseDias: number;
        cargoFijo: string;
    }>;
    productos(soloActivos?: boolean): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: number;
        activo: boolean;
        codigo: string;
        nombre: string;
        descripcion: string | null;
        montoMinimo: import("@prisma/client-runtime-utils").Decimal | null;
        montoMaximo: import("@prisma/client-runtime-utils").Decimal | null;
        plazoMinimo: number | null;
        plazoMaximo: number | null;
        tasaMensualDefecto: import("@prisma/client-runtime-utils").Decimal | null;
        sistemaDefecto: import("../generated/prisma/enums.js").SistemaAmortizacion;
    }[]>;
    crearProducto(dto: CrearProductoDto): Promise<{
        id: number;
        activo: boolean;
        codigo: string;
        nombre: string;
        descripcion: string | null;
        montoMinimo: import("@prisma/client-runtime-utils").Decimal | null;
        montoMaximo: import("@prisma/client-runtime-utils").Decimal | null;
        plazoMinimo: number | null;
        plazoMaximo: number | null;
        tasaMensualDefecto: import("@prisma/client-runtime-utils").Decimal | null;
        sistemaDefecto: import("../generated/prisma/enums.js").SistemaAmortizacion;
    }>;
    actualizarProducto(id: number, dto: ActualizarProductoDto): Promise<{
        id: number;
        activo: boolean;
        codigo: string;
        nombre: string;
        descripcion: string | null;
        montoMinimo: import("@prisma/client-runtime-utils").Decimal | null;
        montoMaximo: import("@prisma/client-runtime-utils").Decimal | null;
        plazoMinimo: number | null;
        plazoMaximo: number | null;
        tasaMensualDefecto: import("@prisma/client-runtime-utils").Decimal | null;
        sistemaDefecto: import("../generated/prisma/enums.js").SistemaAmortizacion;
    }>;
    private validarRangos;
    listarTramos(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: number;
        activo: boolean;
        diasDesde: number;
        diasHasta: number | null;
        tasaAnual: import("@prisma/client-runtime-utils").Decimal;
    }[]>;
    reemplazarTramos(tramos: TramoMoraDto[]): Promise<{
        id: number;
        activo: boolean;
        diasDesde: number;
        diasHasta: number | null;
        tasaAnual: import("@prisma/client-runtime-utils").Decimal;
    }[]>;
    listarCategorias(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: number;
        codigo: string;
        nombre: string;
        diasDesde: number;
        diasHasta: number | null;
        orden: number;
    }[]>;
    listarFeriados(anio?: number): Promise<{
        fecha: string;
        id: number;
        descripcion: string;
    }[]>;
    crearFeriado(dto: CrearFeriadoDto): Promise<{
        fecha: string;
        id: number;
        descripcion: string;
    }>;
    eliminarFeriado(id: number): Promise<{
        mensaje: string;
    }>;
    listarParametros(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        descripcion: string | null;
        clave: string;
        valor: string;
    }[]>;
    actualizarParametros(parametros: {
        clave: string;
        valor: string;
    }[]): Promise<{
        descripcion: string | null;
        clave: string;
        valor: string;
    }[]>;
}
