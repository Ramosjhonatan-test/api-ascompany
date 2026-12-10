import { ActualizarProductoDto, CrearFeriadoDto, CrearProductoDto, ParametrosDto, TramosMoraDto } from './configuracion.dto.js';
import { ConfiguracionService } from './configuracion.service.js';
declare class FiltroAnioDto {
    anio?: number;
}
export declare class ConfiguracionController {
    private readonly config;
    constructor(config: ConfiguracionService);
    productos(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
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
    tramos(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: number;
        activo: boolean;
        diasDesde: number;
        diasHasta: number | null;
        tasaAnual: import("@prisma/client-runtime-utils").Decimal;
    }[]>;
    reemplazarTramos(dto: TramosMoraDto): Promise<{
        id: number;
        activo: boolean;
        diasDesde: number;
        diasHasta: number | null;
        tasaAnual: import("@prisma/client-runtime-utils").Decimal;
    }[]>;
    categorias(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: number;
        codigo: string;
        nombre: string;
        diasDesde: number;
        diasHasta: number | null;
        orden: number;
    }[]>;
    feriados(f: FiltroAnioDto): Promise<{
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
    parametros(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        descripcion: string | null;
        clave: string;
        valor: string;
    }[]>;
    actualizarParametros(dto: ParametrosDto): Promise<{
        descripcion: string | null;
        clave: string;
        valor: string;
    }[]>;
}
export {};
