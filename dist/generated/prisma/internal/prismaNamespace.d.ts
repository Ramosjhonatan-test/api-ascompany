import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models.js";
import { type PrismaClient } from "./class.js";
export type * from '../models.js';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
export declare const prismaVersion: PrismaVersion;
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: runtime.DbNullClass;
export declare const JsonNull: runtime.JsonNullClass;
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> = [
    PrismaClientOptions
] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T extends object ? U extends object ? ((Without<T, U> & U) | (Without<U, T> & T)) & object : U : T;
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly Rol: "Rol";
    readonly Permiso: "Permiso";
    readonly RolPermiso: "RolPermiso";
    readonly Usuario: "Usuario";
    readonly Bitacora: "Bitacora";
    readonly Cliente: "Cliente";
    readonly Garante: "Garante";
    readonly Documento: "Documento";
    readonly EvaluacionCrediticia: "EvaluacionCrediticia";
    readonly Producto: "Producto";
    readonly Prestamo: "Prestamo";
    readonly PrestamoGarante: "PrestamoGarante";
    readonly Cuota: "Cuota";
    readonly Pago: "Pago";
    readonly PagoDetalle: "PagoDetalle";
    readonly GestionCobranza: "GestionCobranza";
    readonly Feriado: "Feriado";
    readonly TramoMora: "TramoMora";
    readonly CategoriaCartera: "CategoriaCartera";
    readonly Parametro: "Parametro";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "rol" | "permiso" | "rolPermiso" | "usuario" | "bitacora" | "cliente" | "garante" | "documento" | "evaluacionCrediticia" | "producto" | "prestamo" | "prestamoGarante" | "cuota" | "pago" | "pagoDetalle" | "gestionCobranza" | "feriado" | "tramoMora" | "categoriaCartera" | "parametro";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        Rol: {
            payload: Prisma.$RolPayload<ExtArgs>;
            fields: Prisma.RolFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RolFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RolFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPayload>;
                };
                findFirst: {
                    args: Prisma.RolFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RolFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPayload>;
                };
                findMany: {
                    args: Prisma.RolFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPayload>[];
                };
                create: {
                    args: Prisma.RolCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPayload>;
                };
                createMany: {
                    args: Prisma.RolCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.RolCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPayload>[];
                };
                delete: {
                    args: Prisma.RolDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPayload>;
                };
                update: {
                    args: Prisma.RolUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPayload>;
                };
                deleteMany: {
                    args: Prisma.RolDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RolUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.RolUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPayload>[];
                };
                upsert: {
                    args: Prisma.RolUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPayload>;
                };
                aggregate: {
                    args: Prisma.RolAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRol>;
                };
                groupBy: {
                    args: Prisma.RolGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RolGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RolCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RolCountAggregateOutputType> | number;
                };
            };
        };
        Permiso: {
            payload: Prisma.$PermisoPayload<ExtArgs>;
            fields: Prisma.PermisoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PermisoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermisoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PermisoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermisoPayload>;
                };
                findFirst: {
                    args: Prisma.PermisoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermisoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PermisoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermisoPayload>;
                };
                findMany: {
                    args: Prisma.PermisoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermisoPayload>[];
                };
                create: {
                    args: Prisma.PermisoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermisoPayload>;
                };
                createMany: {
                    args: Prisma.PermisoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PermisoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermisoPayload>[];
                };
                delete: {
                    args: Prisma.PermisoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermisoPayload>;
                };
                update: {
                    args: Prisma.PermisoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermisoPayload>;
                };
                deleteMany: {
                    args: Prisma.PermisoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PermisoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PermisoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermisoPayload>[];
                };
                upsert: {
                    args: Prisma.PermisoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermisoPayload>;
                };
                aggregate: {
                    args: Prisma.PermisoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePermiso>;
                };
                groupBy: {
                    args: Prisma.PermisoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PermisoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PermisoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PermisoCountAggregateOutputType> | number;
                };
            };
        };
        RolPermiso: {
            payload: Prisma.$RolPermisoPayload<ExtArgs>;
            fields: Prisma.RolPermisoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RolPermisoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPermisoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RolPermisoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPermisoPayload>;
                };
                findFirst: {
                    args: Prisma.RolPermisoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPermisoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RolPermisoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPermisoPayload>;
                };
                findMany: {
                    args: Prisma.RolPermisoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPermisoPayload>[];
                };
                create: {
                    args: Prisma.RolPermisoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPermisoPayload>;
                };
                createMany: {
                    args: Prisma.RolPermisoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.RolPermisoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPermisoPayload>[];
                };
                delete: {
                    args: Prisma.RolPermisoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPermisoPayload>;
                };
                update: {
                    args: Prisma.RolPermisoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPermisoPayload>;
                };
                deleteMany: {
                    args: Prisma.RolPermisoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RolPermisoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.RolPermisoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPermisoPayload>[];
                };
                upsert: {
                    args: Prisma.RolPermisoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolPermisoPayload>;
                };
                aggregate: {
                    args: Prisma.RolPermisoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRolPermiso>;
                };
                groupBy: {
                    args: Prisma.RolPermisoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RolPermisoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RolPermisoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RolPermisoCountAggregateOutputType> | number;
                };
            };
        };
        Usuario: {
            payload: Prisma.$UsuarioPayload<ExtArgs>;
            fields: Prisma.UsuarioFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.UsuarioFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.UsuarioFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>;
                };
                findFirst: {
                    args: Prisma.UsuarioFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.UsuarioFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>;
                };
                findMany: {
                    args: Prisma.UsuarioFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>[];
                };
                create: {
                    args: Prisma.UsuarioCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>;
                };
                createMany: {
                    args: Prisma.UsuarioCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.UsuarioCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>[];
                };
                delete: {
                    args: Prisma.UsuarioDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>;
                };
                update: {
                    args: Prisma.UsuarioUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>;
                };
                deleteMany: {
                    args: Prisma.UsuarioDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.UsuarioUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.UsuarioUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>[];
                };
                upsert: {
                    args: Prisma.UsuarioUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>;
                };
                aggregate: {
                    args: Prisma.UsuarioAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUsuario>;
                };
                groupBy: {
                    args: Prisma.UsuarioGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UsuarioGroupByOutputType>[];
                };
                count: {
                    args: Prisma.UsuarioCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UsuarioCountAggregateOutputType> | number;
                };
            };
        };
        Bitacora: {
            payload: Prisma.$BitacoraPayload<ExtArgs>;
            fields: Prisma.BitacoraFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.BitacoraFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BitacoraPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.BitacoraFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BitacoraPayload>;
                };
                findFirst: {
                    args: Prisma.BitacoraFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BitacoraPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.BitacoraFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BitacoraPayload>;
                };
                findMany: {
                    args: Prisma.BitacoraFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BitacoraPayload>[];
                };
                create: {
                    args: Prisma.BitacoraCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BitacoraPayload>;
                };
                createMany: {
                    args: Prisma.BitacoraCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.BitacoraCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BitacoraPayload>[];
                };
                delete: {
                    args: Prisma.BitacoraDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BitacoraPayload>;
                };
                update: {
                    args: Prisma.BitacoraUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BitacoraPayload>;
                };
                deleteMany: {
                    args: Prisma.BitacoraDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.BitacoraUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.BitacoraUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BitacoraPayload>[];
                };
                upsert: {
                    args: Prisma.BitacoraUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BitacoraPayload>;
                };
                aggregate: {
                    args: Prisma.BitacoraAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateBitacora>;
                };
                groupBy: {
                    args: Prisma.BitacoraGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BitacoraGroupByOutputType>[];
                };
                count: {
                    args: Prisma.BitacoraCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BitacoraCountAggregateOutputType> | number;
                };
            };
        };
        Cliente: {
            payload: Prisma.$ClientePayload<ExtArgs>;
            fields: Prisma.ClienteFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ClienteFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ClienteFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientePayload>;
                };
                findFirst: {
                    args: Prisma.ClienteFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ClienteFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientePayload>;
                };
                findMany: {
                    args: Prisma.ClienteFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientePayload>[];
                };
                create: {
                    args: Prisma.ClienteCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientePayload>;
                };
                createMany: {
                    args: Prisma.ClienteCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ClienteCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientePayload>[];
                };
                delete: {
                    args: Prisma.ClienteDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientePayload>;
                };
                update: {
                    args: Prisma.ClienteUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientePayload>;
                };
                deleteMany: {
                    args: Prisma.ClienteDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ClienteUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ClienteUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientePayload>[];
                };
                upsert: {
                    args: Prisma.ClienteUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientePayload>;
                };
                aggregate: {
                    args: Prisma.ClienteAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCliente>;
                };
                groupBy: {
                    args: Prisma.ClienteGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ClienteGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ClienteCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ClienteCountAggregateOutputType> | number;
                };
            };
        };
        Garante: {
            payload: Prisma.$GarantePayload<ExtArgs>;
            fields: Prisma.GaranteFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.GaranteFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GarantePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.GaranteFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GarantePayload>;
                };
                findFirst: {
                    args: Prisma.GaranteFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GarantePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.GaranteFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GarantePayload>;
                };
                findMany: {
                    args: Prisma.GaranteFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GarantePayload>[];
                };
                create: {
                    args: Prisma.GaranteCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GarantePayload>;
                };
                createMany: {
                    args: Prisma.GaranteCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.GaranteCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GarantePayload>[];
                };
                delete: {
                    args: Prisma.GaranteDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GarantePayload>;
                };
                update: {
                    args: Prisma.GaranteUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GarantePayload>;
                };
                deleteMany: {
                    args: Prisma.GaranteDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.GaranteUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.GaranteUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GarantePayload>[];
                };
                upsert: {
                    args: Prisma.GaranteUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GarantePayload>;
                };
                aggregate: {
                    args: Prisma.GaranteAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateGarante>;
                };
                groupBy: {
                    args: Prisma.GaranteGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.GaranteGroupByOutputType>[];
                };
                count: {
                    args: Prisma.GaranteCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.GaranteCountAggregateOutputType> | number;
                };
            };
        };
        Documento: {
            payload: Prisma.$DocumentoPayload<ExtArgs>;
            fields: Prisma.DocumentoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.DocumentoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DocumentoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.DocumentoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DocumentoPayload>;
                };
                findFirst: {
                    args: Prisma.DocumentoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DocumentoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.DocumentoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DocumentoPayload>;
                };
                findMany: {
                    args: Prisma.DocumentoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DocumentoPayload>[];
                };
                create: {
                    args: Prisma.DocumentoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DocumentoPayload>;
                };
                createMany: {
                    args: Prisma.DocumentoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.DocumentoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DocumentoPayload>[];
                };
                delete: {
                    args: Prisma.DocumentoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DocumentoPayload>;
                };
                update: {
                    args: Prisma.DocumentoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DocumentoPayload>;
                };
                deleteMany: {
                    args: Prisma.DocumentoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.DocumentoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.DocumentoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DocumentoPayload>[];
                };
                upsert: {
                    args: Prisma.DocumentoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DocumentoPayload>;
                };
                aggregate: {
                    args: Prisma.DocumentoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateDocumento>;
                };
                groupBy: {
                    args: Prisma.DocumentoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DocumentoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.DocumentoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DocumentoCountAggregateOutputType> | number;
                };
            };
        };
        EvaluacionCrediticia: {
            payload: Prisma.$EvaluacionCrediticiaPayload<ExtArgs>;
            fields: Prisma.EvaluacionCrediticiaFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EvaluacionCrediticiaFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EvaluacionCrediticiaPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EvaluacionCrediticiaFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EvaluacionCrediticiaPayload>;
                };
                findFirst: {
                    args: Prisma.EvaluacionCrediticiaFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EvaluacionCrediticiaPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EvaluacionCrediticiaFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EvaluacionCrediticiaPayload>;
                };
                findMany: {
                    args: Prisma.EvaluacionCrediticiaFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EvaluacionCrediticiaPayload>[];
                };
                create: {
                    args: Prisma.EvaluacionCrediticiaCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EvaluacionCrediticiaPayload>;
                };
                createMany: {
                    args: Prisma.EvaluacionCrediticiaCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.EvaluacionCrediticiaCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EvaluacionCrediticiaPayload>[];
                };
                delete: {
                    args: Prisma.EvaluacionCrediticiaDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EvaluacionCrediticiaPayload>;
                };
                update: {
                    args: Prisma.EvaluacionCrediticiaUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EvaluacionCrediticiaPayload>;
                };
                deleteMany: {
                    args: Prisma.EvaluacionCrediticiaDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EvaluacionCrediticiaUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.EvaluacionCrediticiaUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EvaluacionCrediticiaPayload>[];
                };
                upsert: {
                    args: Prisma.EvaluacionCrediticiaUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EvaluacionCrediticiaPayload>;
                };
                aggregate: {
                    args: Prisma.EvaluacionCrediticiaAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEvaluacionCrediticia>;
                };
                groupBy: {
                    args: Prisma.EvaluacionCrediticiaGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EvaluacionCrediticiaGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EvaluacionCrediticiaCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EvaluacionCrediticiaCountAggregateOutputType> | number;
                };
            };
        };
        Producto: {
            payload: Prisma.$ProductoPayload<ExtArgs>;
            fields: Prisma.ProductoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ProductoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProductoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ProductoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProductoPayload>;
                };
                findFirst: {
                    args: Prisma.ProductoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProductoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ProductoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProductoPayload>;
                };
                findMany: {
                    args: Prisma.ProductoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProductoPayload>[];
                };
                create: {
                    args: Prisma.ProductoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProductoPayload>;
                };
                createMany: {
                    args: Prisma.ProductoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ProductoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProductoPayload>[];
                };
                delete: {
                    args: Prisma.ProductoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProductoPayload>;
                };
                update: {
                    args: Prisma.ProductoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProductoPayload>;
                };
                deleteMany: {
                    args: Prisma.ProductoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ProductoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ProductoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProductoPayload>[];
                };
                upsert: {
                    args: Prisma.ProductoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProductoPayload>;
                };
                aggregate: {
                    args: Prisma.ProductoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateProducto>;
                };
                groupBy: {
                    args: Prisma.ProductoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProductoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ProductoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProductoCountAggregateOutputType> | number;
                };
            };
        };
        Prestamo: {
            payload: Prisma.$PrestamoPayload<ExtArgs>;
            fields: Prisma.PrestamoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PrestamoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PrestamoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoPayload>;
                };
                findFirst: {
                    args: Prisma.PrestamoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PrestamoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoPayload>;
                };
                findMany: {
                    args: Prisma.PrestamoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoPayload>[];
                };
                create: {
                    args: Prisma.PrestamoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoPayload>;
                };
                createMany: {
                    args: Prisma.PrestamoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PrestamoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoPayload>[];
                };
                delete: {
                    args: Prisma.PrestamoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoPayload>;
                };
                update: {
                    args: Prisma.PrestamoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoPayload>;
                };
                deleteMany: {
                    args: Prisma.PrestamoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PrestamoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PrestamoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoPayload>[];
                };
                upsert: {
                    args: Prisma.PrestamoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoPayload>;
                };
                aggregate: {
                    args: Prisma.PrestamoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePrestamo>;
                };
                groupBy: {
                    args: Prisma.PrestamoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PrestamoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PrestamoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PrestamoCountAggregateOutputType> | number;
                };
            };
        };
        PrestamoGarante: {
            payload: Prisma.$PrestamoGarantePayload<ExtArgs>;
            fields: Prisma.PrestamoGaranteFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PrestamoGaranteFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoGarantePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PrestamoGaranteFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoGarantePayload>;
                };
                findFirst: {
                    args: Prisma.PrestamoGaranteFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoGarantePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PrestamoGaranteFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoGarantePayload>;
                };
                findMany: {
                    args: Prisma.PrestamoGaranteFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoGarantePayload>[];
                };
                create: {
                    args: Prisma.PrestamoGaranteCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoGarantePayload>;
                };
                createMany: {
                    args: Prisma.PrestamoGaranteCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PrestamoGaranteCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoGarantePayload>[];
                };
                delete: {
                    args: Prisma.PrestamoGaranteDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoGarantePayload>;
                };
                update: {
                    args: Prisma.PrestamoGaranteUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoGarantePayload>;
                };
                deleteMany: {
                    args: Prisma.PrestamoGaranteDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PrestamoGaranteUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PrestamoGaranteUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoGarantePayload>[];
                };
                upsert: {
                    args: Prisma.PrestamoGaranteUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrestamoGarantePayload>;
                };
                aggregate: {
                    args: Prisma.PrestamoGaranteAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePrestamoGarante>;
                };
                groupBy: {
                    args: Prisma.PrestamoGaranteGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PrestamoGaranteGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PrestamoGaranteCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PrestamoGaranteCountAggregateOutputType> | number;
                };
            };
        };
        Cuota: {
            payload: Prisma.$CuotaPayload<ExtArgs>;
            fields: Prisma.CuotaFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CuotaFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CuotaPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CuotaFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CuotaPayload>;
                };
                findFirst: {
                    args: Prisma.CuotaFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CuotaPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CuotaFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CuotaPayload>;
                };
                findMany: {
                    args: Prisma.CuotaFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CuotaPayload>[];
                };
                create: {
                    args: Prisma.CuotaCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CuotaPayload>;
                };
                createMany: {
                    args: Prisma.CuotaCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.CuotaCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CuotaPayload>[];
                };
                delete: {
                    args: Prisma.CuotaDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CuotaPayload>;
                };
                update: {
                    args: Prisma.CuotaUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CuotaPayload>;
                };
                deleteMany: {
                    args: Prisma.CuotaDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CuotaUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.CuotaUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CuotaPayload>[];
                };
                upsert: {
                    args: Prisma.CuotaUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CuotaPayload>;
                };
                aggregate: {
                    args: Prisma.CuotaAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCuota>;
                };
                groupBy: {
                    args: Prisma.CuotaGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CuotaGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CuotaCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CuotaCountAggregateOutputType> | number;
                };
            };
        };
        Pago: {
            payload: Prisma.$PagoPayload<ExtArgs>;
            fields: Prisma.PagoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PagoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PagoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoPayload>;
                };
                findFirst: {
                    args: Prisma.PagoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PagoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoPayload>;
                };
                findMany: {
                    args: Prisma.PagoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoPayload>[];
                };
                create: {
                    args: Prisma.PagoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoPayload>;
                };
                createMany: {
                    args: Prisma.PagoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PagoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoPayload>[];
                };
                delete: {
                    args: Prisma.PagoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoPayload>;
                };
                update: {
                    args: Prisma.PagoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoPayload>;
                };
                deleteMany: {
                    args: Prisma.PagoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PagoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PagoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoPayload>[];
                };
                upsert: {
                    args: Prisma.PagoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoPayload>;
                };
                aggregate: {
                    args: Prisma.PagoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePago>;
                };
                groupBy: {
                    args: Prisma.PagoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PagoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PagoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PagoCountAggregateOutputType> | number;
                };
            };
        };
        PagoDetalle: {
            payload: Prisma.$PagoDetallePayload<ExtArgs>;
            fields: Prisma.PagoDetalleFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PagoDetalleFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoDetallePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PagoDetalleFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoDetallePayload>;
                };
                findFirst: {
                    args: Prisma.PagoDetalleFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoDetallePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PagoDetalleFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoDetallePayload>;
                };
                findMany: {
                    args: Prisma.PagoDetalleFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoDetallePayload>[];
                };
                create: {
                    args: Prisma.PagoDetalleCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoDetallePayload>;
                };
                createMany: {
                    args: Prisma.PagoDetalleCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PagoDetalleCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoDetallePayload>[];
                };
                delete: {
                    args: Prisma.PagoDetalleDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoDetallePayload>;
                };
                update: {
                    args: Prisma.PagoDetalleUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoDetallePayload>;
                };
                deleteMany: {
                    args: Prisma.PagoDetalleDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PagoDetalleUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PagoDetalleUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoDetallePayload>[];
                };
                upsert: {
                    args: Prisma.PagoDetalleUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PagoDetallePayload>;
                };
                aggregate: {
                    args: Prisma.PagoDetalleAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePagoDetalle>;
                };
                groupBy: {
                    args: Prisma.PagoDetalleGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PagoDetalleGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PagoDetalleCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PagoDetalleCountAggregateOutputType> | number;
                };
            };
        };
        GestionCobranza: {
            payload: Prisma.$GestionCobranzaPayload<ExtArgs>;
            fields: Prisma.GestionCobranzaFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.GestionCobranzaFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GestionCobranzaPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.GestionCobranzaFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GestionCobranzaPayload>;
                };
                findFirst: {
                    args: Prisma.GestionCobranzaFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GestionCobranzaPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.GestionCobranzaFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GestionCobranzaPayload>;
                };
                findMany: {
                    args: Prisma.GestionCobranzaFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GestionCobranzaPayload>[];
                };
                create: {
                    args: Prisma.GestionCobranzaCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GestionCobranzaPayload>;
                };
                createMany: {
                    args: Prisma.GestionCobranzaCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.GestionCobranzaCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GestionCobranzaPayload>[];
                };
                delete: {
                    args: Prisma.GestionCobranzaDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GestionCobranzaPayload>;
                };
                update: {
                    args: Prisma.GestionCobranzaUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GestionCobranzaPayload>;
                };
                deleteMany: {
                    args: Prisma.GestionCobranzaDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.GestionCobranzaUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.GestionCobranzaUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GestionCobranzaPayload>[];
                };
                upsert: {
                    args: Prisma.GestionCobranzaUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GestionCobranzaPayload>;
                };
                aggregate: {
                    args: Prisma.GestionCobranzaAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateGestionCobranza>;
                };
                groupBy: {
                    args: Prisma.GestionCobranzaGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.GestionCobranzaGroupByOutputType>[];
                };
                count: {
                    args: Prisma.GestionCobranzaCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.GestionCobranzaCountAggregateOutputType> | number;
                };
            };
        };
        Feriado: {
            payload: Prisma.$FeriadoPayload<ExtArgs>;
            fields: Prisma.FeriadoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.FeriadoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FeriadoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.FeriadoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FeriadoPayload>;
                };
                findFirst: {
                    args: Prisma.FeriadoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FeriadoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.FeriadoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FeriadoPayload>;
                };
                findMany: {
                    args: Prisma.FeriadoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FeriadoPayload>[];
                };
                create: {
                    args: Prisma.FeriadoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FeriadoPayload>;
                };
                createMany: {
                    args: Prisma.FeriadoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.FeriadoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FeriadoPayload>[];
                };
                delete: {
                    args: Prisma.FeriadoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FeriadoPayload>;
                };
                update: {
                    args: Prisma.FeriadoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FeriadoPayload>;
                };
                deleteMany: {
                    args: Prisma.FeriadoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.FeriadoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.FeriadoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FeriadoPayload>[];
                };
                upsert: {
                    args: Prisma.FeriadoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FeriadoPayload>;
                };
                aggregate: {
                    args: Prisma.FeriadoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFeriado>;
                };
                groupBy: {
                    args: Prisma.FeriadoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FeriadoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.FeriadoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FeriadoCountAggregateOutputType> | number;
                };
            };
        };
        TramoMora: {
            payload: Prisma.$TramoMoraPayload<ExtArgs>;
            fields: Prisma.TramoMoraFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TramoMoraFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TramoMoraPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TramoMoraFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TramoMoraPayload>;
                };
                findFirst: {
                    args: Prisma.TramoMoraFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TramoMoraPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TramoMoraFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TramoMoraPayload>;
                };
                findMany: {
                    args: Prisma.TramoMoraFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TramoMoraPayload>[];
                };
                create: {
                    args: Prisma.TramoMoraCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TramoMoraPayload>;
                };
                createMany: {
                    args: Prisma.TramoMoraCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.TramoMoraCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TramoMoraPayload>[];
                };
                delete: {
                    args: Prisma.TramoMoraDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TramoMoraPayload>;
                };
                update: {
                    args: Prisma.TramoMoraUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TramoMoraPayload>;
                };
                deleteMany: {
                    args: Prisma.TramoMoraDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TramoMoraUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.TramoMoraUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TramoMoraPayload>[];
                };
                upsert: {
                    args: Prisma.TramoMoraUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TramoMoraPayload>;
                };
                aggregate: {
                    args: Prisma.TramoMoraAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTramoMora>;
                };
                groupBy: {
                    args: Prisma.TramoMoraGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TramoMoraGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TramoMoraCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TramoMoraCountAggregateOutputType> | number;
                };
            };
        };
        CategoriaCartera: {
            payload: Prisma.$CategoriaCarteraPayload<ExtArgs>;
            fields: Prisma.CategoriaCarteraFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CategoriaCarteraFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriaCarteraPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CategoriaCarteraFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriaCarteraPayload>;
                };
                findFirst: {
                    args: Prisma.CategoriaCarteraFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriaCarteraPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CategoriaCarteraFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriaCarteraPayload>;
                };
                findMany: {
                    args: Prisma.CategoriaCarteraFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriaCarteraPayload>[];
                };
                create: {
                    args: Prisma.CategoriaCarteraCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriaCarteraPayload>;
                };
                createMany: {
                    args: Prisma.CategoriaCarteraCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.CategoriaCarteraCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriaCarteraPayload>[];
                };
                delete: {
                    args: Prisma.CategoriaCarteraDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriaCarteraPayload>;
                };
                update: {
                    args: Prisma.CategoriaCarteraUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriaCarteraPayload>;
                };
                deleteMany: {
                    args: Prisma.CategoriaCarteraDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CategoriaCarteraUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.CategoriaCarteraUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriaCarteraPayload>[];
                };
                upsert: {
                    args: Prisma.CategoriaCarteraUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriaCarteraPayload>;
                };
                aggregate: {
                    args: Prisma.CategoriaCarteraAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCategoriaCartera>;
                };
                groupBy: {
                    args: Prisma.CategoriaCarteraGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CategoriaCarteraGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CategoriaCarteraCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CategoriaCarteraCountAggregateOutputType> | number;
                };
            };
        };
        Parametro: {
            payload: Prisma.$ParametroPayload<ExtArgs>;
            fields: Prisma.ParametroFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ParametroFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParametroPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ParametroFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParametroPayload>;
                };
                findFirst: {
                    args: Prisma.ParametroFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParametroPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ParametroFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParametroPayload>;
                };
                findMany: {
                    args: Prisma.ParametroFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParametroPayload>[];
                };
                create: {
                    args: Prisma.ParametroCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParametroPayload>;
                };
                createMany: {
                    args: Prisma.ParametroCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ParametroCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParametroPayload>[];
                };
                delete: {
                    args: Prisma.ParametroDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParametroPayload>;
                };
                update: {
                    args: Prisma.ParametroUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParametroPayload>;
                };
                deleteMany: {
                    args: Prisma.ParametroDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ParametroUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ParametroUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParametroPayload>[];
                };
                upsert: {
                    args: Prisma.ParametroUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParametroPayload>;
                };
                aggregate: {
                    args: Prisma.ParametroAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateParametro>;
                };
                groupBy: {
                    args: Prisma.ParametroGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ParametroGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ParametroCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ParametroCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const RolScalarFieldEnum: {
    readonly id: "id";
    readonly codigo: "codigo";
    readonly nombre: "nombre";
    readonly descripcion: "descripcion";
    readonly activo: "activo";
};
export type RolScalarFieldEnum = (typeof RolScalarFieldEnum)[keyof typeof RolScalarFieldEnum];
export declare const PermisoScalarFieldEnum: {
    readonly id: "id";
    readonly codigo: "codigo";
    readonly modulo: "modulo";
    readonly descripcion: "descripcion";
};
export type PermisoScalarFieldEnum = (typeof PermisoScalarFieldEnum)[keyof typeof PermisoScalarFieldEnum];
export declare const RolPermisoScalarFieldEnum: {
    readonly rolId: "rolId";
    readonly permisoId: "permisoId";
};
export type RolPermisoScalarFieldEnum = (typeof RolPermisoScalarFieldEnum)[keyof typeof RolPermisoScalarFieldEnum];
export declare const UsuarioScalarFieldEnum: {
    readonly id: "id";
    readonly username: "username";
    readonly passwordHash: "passwordHash";
    readonly nombres: "nombres";
    readonly apellidos: "apellidos";
    readonly ci: "ci";
    readonly email: "email";
    readonly telefono: "telefono";
    readonly rolId: "rolId";
    readonly activo: "activo";
    readonly debeCambiarPassword: "debeCambiarPassword";
    readonly intentosFallidos: "intentosFallidos";
    readonly bloqueadoHasta: "bloqueadoHasta";
    readonly ultimoAcceso: "ultimoAcceso";
    readonly creadoEn: "creadoEn";
    readonly actualizadoEn: "actualizadoEn";
};
export type UsuarioScalarFieldEnum = (typeof UsuarioScalarFieldEnum)[keyof typeof UsuarioScalarFieldEnum];
export declare const BitacoraScalarFieldEnum: {
    readonly id: "id";
    readonly usuarioId: "usuarioId";
    readonly accion: "accion";
    readonly entidad: "entidad";
    readonly entidadId: "entidadId";
    readonly detalle: "detalle";
    readonly ip: "ip";
    readonly userAgent: "userAgent";
    readonly fecha: "fecha";
};
export type BitacoraScalarFieldEnum = (typeof BitacoraScalarFieldEnum)[keyof typeof BitacoraScalarFieldEnum];
export declare const ClienteScalarFieldEnum: {
    readonly id: "id";
    readonly ci: "ci";
    readonly complemento: "complemento";
    readonly expedido: "expedido";
    readonly nombres: "nombres";
    readonly apellidoPaterno: "apellidoPaterno";
    readonly apellidoMaterno: "apellidoMaterno";
    readonly fechaNacimiento: "fechaNacimiento";
    readonly sexo: "sexo";
    readonly estadoCivil: "estadoCivil";
    readonly celular: "celular";
    readonly telefono: "telefono";
    readonly email: "email";
    readonly direccion: "direccion";
    readonly zona: "zona";
    readonly actividadEconomica: "actividadEconomica";
    readonly direccionNegocio: "direccionNegocio";
    readonly latitud: "latitud";
    readonly longitud: "longitud";
    readonly latitudNegocio: "latitudNegocio";
    readonly longitudNegocio: "longitudNegocio";
    readonly referencia: "referencia";
    readonly observaciones: "observaciones";
    readonly activo: "activo";
    readonly registradoPorId: "registradoPorId";
    readonly creadoEn: "creadoEn";
    readonly actualizadoEn: "actualizadoEn";
};
export type ClienteScalarFieldEnum = (typeof ClienteScalarFieldEnum)[keyof typeof ClienteScalarFieldEnum];
export declare const GaranteScalarFieldEnum: {
    readonly id: "id";
    readonly ci: "ci";
    readonly complemento: "complemento";
    readonly expedido: "expedido";
    readonly nombres: "nombres";
    readonly apellidoPaterno: "apellidoPaterno";
    readonly apellidoMaterno: "apellidoMaterno";
    readonly fechaNacimiento: "fechaNacimiento";
    readonly celular: "celular";
    readonly telefono: "telefono";
    readonly direccion: "direccion";
    readonly latitud: "latitud";
    readonly longitud: "longitud";
    readonly ocupacion: "ocupacion";
    readonly ingresoMensual: "ingresoMensual";
    readonly observaciones: "observaciones";
    readonly activo: "activo";
    readonly creadoEn: "creadoEn";
    readonly actualizadoEn: "actualizadoEn";
};
export type GaranteScalarFieldEnum = (typeof GaranteScalarFieldEnum)[keyof typeof GaranteScalarFieldEnum];
export declare const DocumentoScalarFieldEnum: {
    readonly id: "id";
    readonly clienteId: "clienteId";
    readonly garanteId: "garanteId";
    readonly tipo: "tipo";
    readonly nombreOriginal: "nombreOriginal";
    readonly archivo: "archivo";
    readonly mimeType: "mimeType";
    readonly tamano: "tamano";
    readonly sha256: "sha256";
    readonly observacion: "observacion";
    readonly subidoPorId: "subidoPorId";
    readonly creadoEn: "creadoEn";
};
export type DocumentoScalarFieldEnum = (typeof DocumentoScalarFieldEnum)[keyof typeof DocumentoScalarFieldEnum];
export declare const EvaluacionCrediticiaScalarFieldEnum: {
    readonly id: "id";
    readonly clienteId: "clienteId";
    readonly fecha: "fecha";
    readonly ventasMensuales: "ventasMensuales";
    readonly costoVentas: "costoVentas";
    readonly gastosOperativos: "gastosOperativos";
    readonly gastosFamiliares: "gastosFamiliares";
    readonly otrosIngresos: "otrosIngresos";
    readonly otrasDeudas: "otrasDeudas";
    readonly saldoDisponible: "saldoDisponible";
    readonly margenSeguridad: "margenSeguridad";
    readonly capacidadPago: "capacidadPago";
    readonly observaciones: "observaciones";
    readonly evaluadoPorId: "evaluadoPorId";
};
export type EvaluacionCrediticiaScalarFieldEnum = (typeof EvaluacionCrediticiaScalarFieldEnum)[keyof typeof EvaluacionCrediticiaScalarFieldEnum];
export declare const ProductoScalarFieldEnum: {
    readonly id: "id";
    readonly codigo: "codigo";
    readonly nombre: "nombre";
    readonly descripcion: "descripcion";
    readonly montoMinimo: "montoMinimo";
    readonly montoMaximo: "montoMaximo";
    readonly plazoMinimo: "plazoMinimo";
    readonly plazoMaximo: "plazoMaximo";
    readonly tasaMensualDefecto: "tasaMensualDefecto";
    readonly sistemaDefecto: "sistemaDefecto";
    readonly activo: "activo";
};
export type ProductoScalarFieldEnum = (typeof ProductoScalarFieldEnum)[keyof typeof ProductoScalarFieldEnum];
export declare const PrestamoScalarFieldEnum: {
    readonly id: "id";
    readonly numero: "numero";
    readonly clienteId: "clienteId";
    readonly productoId: "productoId";
    readonly evaluacionId: "evaluacionId";
    readonly asesorId: "asesorId";
    readonly aprobadoPorId: "aprobadoPorId";
    readonly prestamoOrigenId: "prestamoOrigenId";
    readonly monto: "monto";
    readonly tasaMensual: "tasaMensual";
    readonly tasaAdicional: "tasaAdicional";
    readonly costoFijoTotal: "costoFijoTotal";
    readonly frecuencia: "frecuencia";
    readonly numeroCuotas: "numeroCuotas";
    readonly sistema: "sistema";
    readonly destino: "destino";
    readonly fechaSolicitud: "fechaSolicitud";
    readonly fechaAprobacion: "fechaAprobacion";
    readonly fechaDesembolso: "fechaDesembolso";
    readonly fechaPrimeraCuota: "fechaPrimeraCuota";
    readonly totalInteres: "totalInteres";
    readonly totalCostos: "totalCostos";
    readonly totalPagar: "totalPagar";
    readonly saldoCapital: "saldoCapital";
    readonly numeroReprogramaciones: "numeroReprogramaciones";
    readonly estado: "estado";
    readonly observaciones: "observaciones";
    readonly creadoEn: "creadoEn";
    readonly actualizadoEn: "actualizadoEn";
};
export type PrestamoScalarFieldEnum = (typeof PrestamoScalarFieldEnum)[keyof typeof PrestamoScalarFieldEnum];
export declare const PrestamoGaranteScalarFieldEnum: {
    readonly prestamoId: "prestamoId";
    readonly garanteId: "garanteId";
    readonly relacion: "relacion";
};
export type PrestamoGaranteScalarFieldEnum = (typeof PrestamoGaranteScalarFieldEnum)[keyof typeof PrestamoGaranteScalarFieldEnum];
export declare const CuotaScalarFieldEnum: {
    readonly id: "id";
    readonly prestamoId: "prestamoId";
    readonly numero: "numero";
    readonly fechaVencimiento: "fechaVencimiento";
    readonly capital: "capital";
    readonly interes: "interes";
    readonly costoAdicional: "costoAdicional";
    readonly total: "total";
    readonly saldoCapital: "saldoCapital";
    readonly capitalPagado: "capitalPagado";
    readonly interesPagado: "interesPagado";
    readonly costoPagado: "costoPagado";
    readonly moraPagada: "moraPagada";
    readonly fechaPagoTotal: "fechaPagoTotal";
    readonly estado: "estado";
};
export type CuotaScalarFieldEnum = (typeof CuotaScalarFieldEnum)[keyof typeof CuotaScalarFieldEnum];
export declare const PagoScalarFieldEnum: {
    readonly id: "id";
    readonly numeroRecibo: "numeroRecibo";
    readonly prestamoId: "prestamoId";
    readonly fecha: "fecha";
    readonly montoTotal: "montoTotal";
    readonly aplicadoMora: "aplicadoMora";
    readonly aplicadoInteres: "aplicadoInteres";
    readonly aplicadoCosto: "aplicadoCosto";
    readonly aplicadoCapital: "aplicadoCapital";
    readonly metodo: "metodo";
    readonly referencia: "referencia";
    readonly observaciones: "observaciones";
    readonly registradoPorId: "registradoPorId";
    readonly anulado: "anulado";
    readonly anuladoPorId: "anuladoPorId";
    readonly motivoAnulacion: "motivoAnulacion";
    readonly creadoEn: "creadoEn";
};
export type PagoScalarFieldEnum = (typeof PagoScalarFieldEnum)[keyof typeof PagoScalarFieldEnum];
export declare const PagoDetalleScalarFieldEnum: {
    readonly id: "id";
    readonly pagoId: "pagoId";
    readonly cuotaId: "cuotaId";
    readonly mora: "mora";
    readonly interes: "interes";
    readonly costo: "costo";
    readonly capital: "capital";
};
export type PagoDetalleScalarFieldEnum = (typeof PagoDetalleScalarFieldEnum)[keyof typeof PagoDetalleScalarFieldEnum];
export declare const GestionCobranzaScalarFieldEnum: {
    readonly id: "id";
    readonly prestamoId: "prestamoId";
    readonly cuotaId: "cuotaId";
    readonly usuarioId: "usuarioId";
    readonly fecha: "fecha";
    readonly tipo: "tipo";
    readonly resultado: "resultado";
    readonly fechaCompromiso: "fechaCompromiso";
    readonly montoCompromiso: "montoCompromiso";
    readonly observaciones: "observaciones";
};
export type GestionCobranzaScalarFieldEnum = (typeof GestionCobranzaScalarFieldEnum)[keyof typeof GestionCobranzaScalarFieldEnum];
export declare const FeriadoScalarFieldEnum: {
    readonly id: "id";
    readonly fecha: "fecha";
    readonly descripcion: "descripcion";
};
export type FeriadoScalarFieldEnum = (typeof FeriadoScalarFieldEnum)[keyof typeof FeriadoScalarFieldEnum];
export declare const TramoMoraScalarFieldEnum: {
    readonly id: "id";
    readonly diasDesde: "diasDesde";
    readonly diasHasta: "diasHasta";
    readonly tasaAnual: "tasaAnual";
    readonly activo: "activo";
};
export type TramoMoraScalarFieldEnum = (typeof TramoMoraScalarFieldEnum)[keyof typeof TramoMoraScalarFieldEnum];
export declare const CategoriaCarteraScalarFieldEnum: {
    readonly id: "id";
    readonly codigo: "codigo";
    readonly nombre: "nombre";
    readonly diasDesde: "diasDesde";
    readonly diasHasta: "diasHasta";
    readonly orden: "orden";
};
export type CategoriaCarteraScalarFieldEnum = (typeof CategoriaCarteraScalarFieldEnum)[keyof typeof CategoriaCarteraScalarFieldEnum];
export declare const ParametroScalarFieldEnum: {
    readonly clave: "clave";
    readonly valor: "valor";
    readonly descripcion: "descripcion";
};
export type ParametroScalarFieldEnum = (typeof ParametroScalarFieldEnum)[keyof typeof ParametroScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const JsonNullValueFilter: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
    readonly AnyNull: runtime.AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>;
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>;
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>;
export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>;
export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>;
export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>;
export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>;
export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>;
export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>;
export type EnumTipoDocumentoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TipoDocumento'>;
export type ListEnumTipoDocumentoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TipoDocumento[]'>;
export type EnumSistemaAmortizacionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SistemaAmortizacion'>;
export type ListEnumSistemaAmortizacionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SistemaAmortizacion[]'>;
export type EnumFrecuenciaFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Frecuencia'>;
export type ListEnumFrecuenciaFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Frecuencia[]'>;
export type EnumEstadoPrestamoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EstadoPrestamo'>;
export type ListEnumEstadoPrestamoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EstadoPrestamo[]'>;
export type EnumEstadoCuotaFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EstadoCuota'>;
export type ListEnumEstadoCuotaFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EstadoCuota[]'>;
export type EnumMetodoPagoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MetodoPago'>;
export type ListEnumMetodoPagoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MetodoPago[]'>;
export type EnumTipoGestionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TipoGestion'>;
export type ListEnumTipoGestionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TipoGestion[]'>;
export type EnumResultadoGestionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ResultadoGestion'>;
export type ListEnumResultadoGestionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ResultadoGestion[]'>;
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>;
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export interface PrismaClientBaseOptions {
    errorFormat?: ErrorFormat;
    log?: (LogLevel | LogDefinition)[];
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    omit?: GlobalOmitConfig;
    comments?: runtime.SqlCommenterPlugin[];
    queryPlanCacheMaxSize?: number;
}
export interface PrismaClientOptionsWithAccelerateUrl extends PrismaClientBaseOptions {
    accelerateUrl: string;
    adapter?: never;
}
export interface PrismaClientOptionsWithAdapter extends PrismaClientBaseOptions {
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
}
export type PrismaClientOptions = PrismaClientOptionsWithAccelerateUrl | PrismaClientOptionsWithAdapter;
export type GlobalOmitConfig = {
    rol?: Prisma.RolOmit;
    permiso?: Prisma.PermisoOmit;
    rolPermiso?: Prisma.RolPermisoOmit;
    usuario?: Prisma.UsuarioOmit;
    bitacora?: Prisma.BitacoraOmit;
    cliente?: Prisma.ClienteOmit;
    garante?: Prisma.GaranteOmit;
    documento?: Prisma.DocumentoOmit;
    evaluacionCrediticia?: Prisma.EvaluacionCrediticiaOmit;
    producto?: Prisma.ProductoOmit;
    prestamo?: Prisma.PrestamoOmit;
    prestamoGarante?: Prisma.PrestamoGaranteOmit;
    cuota?: Prisma.CuotaOmit;
    pago?: Prisma.PagoOmit;
    pagoDetalle?: Prisma.PagoDetalleOmit;
    gestionCobranza?: Prisma.GestionCobranzaOmit;
    feriado?: Prisma.FeriadoOmit;
    tramoMora?: Prisma.TramoMoraOmit;
    categoriaCartera?: Prisma.CategoriaCarteraOmit;
    parametro?: Prisma.ParametroOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
