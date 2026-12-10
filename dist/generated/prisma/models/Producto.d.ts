import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ProductoModel = runtime.Types.Result.DefaultSelection<Prisma.$ProductoPayload>;
export type AggregateProducto = {
    _count: ProductoCountAggregateOutputType | null;
    _avg: ProductoAvgAggregateOutputType | null;
    _sum: ProductoSumAggregateOutputType | null;
    _min: ProductoMinAggregateOutputType | null;
    _max: ProductoMaxAggregateOutputType | null;
};
export type ProductoAvgAggregateOutputType = {
    id: number | null;
    montoMinimo: runtime.Decimal | null;
    montoMaximo: runtime.Decimal | null;
    plazoMinimo: number | null;
    plazoMaximo: number | null;
    tasaMensualDefecto: runtime.Decimal | null;
};
export type ProductoSumAggregateOutputType = {
    id: number | null;
    montoMinimo: runtime.Decimal | null;
    montoMaximo: runtime.Decimal | null;
    plazoMinimo: number | null;
    plazoMaximo: number | null;
    tasaMensualDefecto: runtime.Decimal | null;
};
export type ProductoMinAggregateOutputType = {
    id: number | null;
    codigo: string | null;
    nombre: string | null;
    descripcion: string | null;
    montoMinimo: runtime.Decimal | null;
    montoMaximo: runtime.Decimal | null;
    plazoMinimo: number | null;
    plazoMaximo: number | null;
    tasaMensualDefecto: runtime.Decimal | null;
    sistemaDefecto: $Enums.SistemaAmortizacion | null;
    activo: boolean | null;
};
export type ProductoMaxAggregateOutputType = {
    id: number | null;
    codigo: string | null;
    nombre: string | null;
    descripcion: string | null;
    montoMinimo: runtime.Decimal | null;
    montoMaximo: runtime.Decimal | null;
    plazoMinimo: number | null;
    plazoMaximo: number | null;
    tasaMensualDefecto: runtime.Decimal | null;
    sistemaDefecto: $Enums.SistemaAmortizacion | null;
    activo: boolean | null;
};
export type ProductoCountAggregateOutputType = {
    id: number;
    codigo: number;
    nombre: number;
    descripcion: number;
    montoMinimo: number;
    montoMaximo: number;
    plazoMinimo: number;
    plazoMaximo: number;
    tasaMensualDefecto: number;
    sistemaDefecto: number;
    activo: number;
    _all: number;
};
export type ProductoAvgAggregateInputType = {
    id?: true;
    montoMinimo?: true;
    montoMaximo?: true;
    plazoMinimo?: true;
    plazoMaximo?: true;
    tasaMensualDefecto?: true;
};
export type ProductoSumAggregateInputType = {
    id?: true;
    montoMinimo?: true;
    montoMaximo?: true;
    plazoMinimo?: true;
    plazoMaximo?: true;
    tasaMensualDefecto?: true;
};
export type ProductoMinAggregateInputType = {
    id?: true;
    codigo?: true;
    nombre?: true;
    descripcion?: true;
    montoMinimo?: true;
    montoMaximo?: true;
    plazoMinimo?: true;
    plazoMaximo?: true;
    tasaMensualDefecto?: true;
    sistemaDefecto?: true;
    activo?: true;
};
export type ProductoMaxAggregateInputType = {
    id?: true;
    codigo?: true;
    nombre?: true;
    descripcion?: true;
    montoMinimo?: true;
    montoMaximo?: true;
    plazoMinimo?: true;
    plazoMaximo?: true;
    tasaMensualDefecto?: true;
    sistemaDefecto?: true;
    activo?: true;
};
export type ProductoCountAggregateInputType = {
    id?: true;
    codigo?: true;
    nombre?: true;
    descripcion?: true;
    montoMinimo?: true;
    montoMaximo?: true;
    plazoMinimo?: true;
    plazoMaximo?: true;
    tasaMensualDefecto?: true;
    sistemaDefecto?: true;
    activo?: true;
    _all?: true;
};
export type ProductoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProductoWhereInput;
    orderBy?: Prisma.ProductoOrderByWithRelationInput | Prisma.ProductoOrderByWithRelationInput[];
    cursor?: Prisma.ProductoWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ProductoCountAggregateInputType;
    _avg?: ProductoAvgAggregateInputType;
    _sum?: ProductoSumAggregateInputType;
    _min?: ProductoMinAggregateInputType;
    _max?: ProductoMaxAggregateInputType;
};
export type GetProductoAggregateType<T extends ProductoAggregateArgs> = {
    [P in keyof T & keyof AggregateProducto]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateProducto[P]> : Prisma.GetScalarType<T[P], AggregateProducto[P]>;
};
export type ProductoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProductoWhereInput;
    orderBy?: Prisma.ProductoOrderByWithAggregationInput | Prisma.ProductoOrderByWithAggregationInput[];
    by: Prisma.ProductoScalarFieldEnum[] | Prisma.ProductoScalarFieldEnum;
    having?: Prisma.ProductoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ProductoCountAggregateInputType | true;
    _avg?: ProductoAvgAggregateInputType;
    _sum?: ProductoSumAggregateInputType;
    _min?: ProductoMinAggregateInputType;
    _max?: ProductoMaxAggregateInputType;
};
export type ProductoGroupByOutputType = {
    id: number;
    codigo: string;
    nombre: string;
    descripcion: string | null;
    montoMinimo: runtime.Decimal | null;
    montoMaximo: runtime.Decimal | null;
    plazoMinimo: number | null;
    plazoMaximo: number | null;
    tasaMensualDefecto: runtime.Decimal | null;
    sistemaDefecto: $Enums.SistemaAmortizacion;
    activo: boolean;
    _count: ProductoCountAggregateOutputType | null;
    _avg: ProductoAvgAggregateOutputType | null;
    _sum: ProductoSumAggregateOutputType | null;
    _min: ProductoMinAggregateOutputType | null;
    _max: ProductoMaxAggregateOutputType | null;
};
export type GetProductoGroupByPayload<T extends ProductoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ProductoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ProductoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ProductoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ProductoGroupByOutputType[P]>;
}>>;
export type ProductoWhereInput = {
    AND?: Prisma.ProductoWhereInput | Prisma.ProductoWhereInput[];
    OR?: Prisma.ProductoWhereInput[];
    NOT?: Prisma.ProductoWhereInput | Prisma.ProductoWhereInput[];
    id?: Prisma.IntFilter<"Producto"> | number;
    codigo?: Prisma.StringFilter<"Producto"> | string;
    nombre?: Prisma.StringFilter<"Producto"> | string;
    descripcion?: Prisma.StringNullableFilter<"Producto"> | string | null;
    montoMinimo?: Prisma.DecimalNullableFilter<"Producto"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    montoMaximo?: Prisma.DecimalNullableFilter<"Producto"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    plazoMinimo?: Prisma.IntNullableFilter<"Producto"> | number | null;
    plazoMaximo?: Prisma.IntNullableFilter<"Producto"> | number | null;
    tasaMensualDefecto?: Prisma.DecimalNullableFilter<"Producto"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    sistemaDefecto?: Prisma.EnumSistemaAmortizacionFilter<"Producto"> | $Enums.SistemaAmortizacion;
    activo?: Prisma.BoolFilter<"Producto"> | boolean;
    prestamos?: Prisma.PrestamoListRelationFilter;
};
export type ProductoOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrderInput | Prisma.SortOrder;
    montoMinimo?: Prisma.SortOrderInput | Prisma.SortOrder;
    montoMaximo?: Prisma.SortOrderInput | Prisma.SortOrder;
    plazoMinimo?: Prisma.SortOrderInput | Prisma.SortOrder;
    plazoMaximo?: Prisma.SortOrderInput | Prisma.SortOrder;
    tasaMensualDefecto?: Prisma.SortOrderInput | Prisma.SortOrder;
    sistemaDefecto?: Prisma.SortOrder;
    activo?: Prisma.SortOrder;
    prestamos?: Prisma.PrestamoOrderByRelationAggregateInput;
};
export type ProductoWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    codigo?: string;
    AND?: Prisma.ProductoWhereInput | Prisma.ProductoWhereInput[];
    OR?: Prisma.ProductoWhereInput[];
    NOT?: Prisma.ProductoWhereInput | Prisma.ProductoWhereInput[];
    nombre?: Prisma.StringFilter<"Producto"> | string;
    descripcion?: Prisma.StringNullableFilter<"Producto"> | string | null;
    montoMinimo?: Prisma.DecimalNullableFilter<"Producto"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    montoMaximo?: Prisma.DecimalNullableFilter<"Producto"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    plazoMinimo?: Prisma.IntNullableFilter<"Producto"> | number | null;
    plazoMaximo?: Prisma.IntNullableFilter<"Producto"> | number | null;
    tasaMensualDefecto?: Prisma.DecimalNullableFilter<"Producto"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    sistemaDefecto?: Prisma.EnumSistemaAmortizacionFilter<"Producto"> | $Enums.SistemaAmortizacion;
    activo?: Prisma.BoolFilter<"Producto"> | boolean;
    prestamos?: Prisma.PrestamoListRelationFilter;
}, "id" | "codigo">;
export type ProductoOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrderInput | Prisma.SortOrder;
    montoMinimo?: Prisma.SortOrderInput | Prisma.SortOrder;
    montoMaximo?: Prisma.SortOrderInput | Prisma.SortOrder;
    plazoMinimo?: Prisma.SortOrderInput | Prisma.SortOrder;
    plazoMaximo?: Prisma.SortOrderInput | Prisma.SortOrder;
    tasaMensualDefecto?: Prisma.SortOrderInput | Prisma.SortOrder;
    sistemaDefecto?: Prisma.SortOrder;
    activo?: Prisma.SortOrder;
    _count?: Prisma.ProductoCountOrderByAggregateInput;
    _avg?: Prisma.ProductoAvgOrderByAggregateInput;
    _max?: Prisma.ProductoMaxOrderByAggregateInput;
    _min?: Prisma.ProductoMinOrderByAggregateInput;
    _sum?: Prisma.ProductoSumOrderByAggregateInput;
};
export type ProductoScalarWhereWithAggregatesInput = {
    AND?: Prisma.ProductoScalarWhereWithAggregatesInput | Prisma.ProductoScalarWhereWithAggregatesInput[];
    OR?: Prisma.ProductoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ProductoScalarWhereWithAggregatesInput | Prisma.ProductoScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Producto"> | number;
    codigo?: Prisma.StringWithAggregatesFilter<"Producto"> | string;
    nombre?: Prisma.StringWithAggregatesFilter<"Producto"> | string;
    descripcion?: Prisma.StringNullableWithAggregatesFilter<"Producto"> | string | null;
    montoMinimo?: Prisma.DecimalNullableWithAggregatesFilter<"Producto"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    montoMaximo?: Prisma.DecimalNullableWithAggregatesFilter<"Producto"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    plazoMinimo?: Prisma.IntNullableWithAggregatesFilter<"Producto"> | number | null;
    plazoMaximo?: Prisma.IntNullableWithAggregatesFilter<"Producto"> | number | null;
    tasaMensualDefecto?: Prisma.DecimalNullableWithAggregatesFilter<"Producto"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    sistemaDefecto?: Prisma.EnumSistemaAmortizacionWithAggregatesFilter<"Producto"> | $Enums.SistemaAmortizacion;
    activo?: Prisma.BoolWithAggregatesFilter<"Producto"> | boolean;
};
export type ProductoCreateInput = {
    codigo: string;
    nombre: string;
    descripcion?: string | null;
    montoMinimo?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    montoMaximo?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    plazoMinimo?: number | null;
    plazoMaximo?: number | null;
    tasaMensualDefecto?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    sistemaDefecto?: $Enums.SistemaAmortizacion;
    activo?: boolean;
    prestamos?: Prisma.PrestamoCreateNestedManyWithoutProductoInput;
};
export type ProductoUncheckedCreateInput = {
    id?: number;
    codigo: string;
    nombre: string;
    descripcion?: string | null;
    montoMinimo?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    montoMaximo?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    plazoMinimo?: number | null;
    plazoMaximo?: number | null;
    tasaMensualDefecto?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    sistemaDefecto?: $Enums.SistemaAmortizacion;
    activo?: boolean;
    prestamos?: Prisma.PrestamoUncheckedCreateNestedManyWithoutProductoInput;
};
export type ProductoUpdateInput = {
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    montoMinimo?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    montoMaximo?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    plazoMinimo?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    plazoMaximo?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tasaMensualDefecto?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    sistemaDefecto?: Prisma.EnumSistemaAmortizacionFieldUpdateOperationsInput | $Enums.SistemaAmortizacion;
    activo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    prestamos?: Prisma.PrestamoUpdateManyWithoutProductoNestedInput;
};
export type ProductoUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    montoMinimo?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    montoMaximo?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    plazoMinimo?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    plazoMaximo?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tasaMensualDefecto?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    sistemaDefecto?: Prisma.EnumSistemaAmortizacionFieldUpdateOperationsInput | $Enums.SistemaAmortizacion;
    activo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    prestamos?: Prisma.PrestamoUncheckedUpdateManyWithoutProductoNestedInput;
};
export type ProductoCreateManyInput = {
    id?: number;
    codigo: string;
    nombre: string;
    descripcion?: string | null;
    montoMinimo?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    montoMaximo?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    plazoMinimo?: number | null;
    plazoMaximo?: number | null;
    tasaMensualDefecto?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    sistemaDefecto?: $Enums.SistemaAmortizacion;
    activo?: boolean;
};
export type ProductoUpdateManyMutationInput = {
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    montoMinimo?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    montoMaximo?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    plazoMinimo?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    plazoMaximo?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tasaMensualDefecto?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    sistemaDefecto?: Prisma.EnumSistemaAmortizacionFieldUpdateOperationsInput | $Enums.SistemaAmortizacion;
    activo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type ProductoUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    montoMinimo?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    montoMaximo?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    plazoMinimo?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    plazoMaximo?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tasaMensualDefecto?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    sistemaDefecto?: Prisma.EnumSistemaAmortizacionFieldUpdateOperationsInput | $Enums.SistemaAmortizacion;
    activo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type ProductoCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
    montoMinimo?: Prisma.SortOrder;
    montoMaximo?: Prisma.SortOrder;
    plazoMinimo?: Prisma.SortOrder;
    plazoMaximo?: Prisma.SortOrder;
    tasaMensualDefecto?: Prisma.SortOrder;
    sistemaDefecto?: Prisma.SortOrder;
    activo?: Prisma.SortOrder;
};
export type ProductoAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    montoMinimo?: Prisma.SortOrder;
    montoMaximo?: Prisma.SortOrder;
    plazoMinimo?: Prisma.SortOrder;
    plazoMaximo?: Prisma.SortOrder;
    tasaMensualDefecto?: Prisma.SortOrder;
};
export type ProductoMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
    montoMinimo?: Prisma.SortOrder;
    montoMaximo?: Prisma.SortOrder;
    plazoMinimo?: Prisma.SortOrder;
    plazoMaximo?: Prisma.SortOrder;
    tasaMensualDefecto?: Prisma.SortOrder;
    sistemaDefecto?: Prisma.SortOrder;
    activo?: Prisma.SortOrder;
};
export type ProductoMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
    montoMinimo?: Prisma.SortOrder;
    montoMaximo?: Prisma.SortOrder;
    plazoMinimo?: Prisma.SortOrder;
    plazoMaximo?: Prisma.SortOrder;
    tasaMensualDefecto?: Prisma.SortOrder;
    sistemaDefecto?: Prisma.SortOrder;
    activo?: Prisma.SortOrder;
};
export type ProductoSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    montoMinimo?: Prisma.SortOrder;
    montoMaximo?: Prisma.SortOrder;
    plazoMinimo?: Prisma.SortOrder;
    plazoMaximo?: Prisma.SortOrder;
    tasaMensualDefecto?: Prisma.SortOrder;
};
export type ProductoScalarRelationFilter = {
    is?: Prisma.ProductoWhereInput;
    isNot?: Prisma.ProductoWhereInput;
};
export type EnumSistemaAmortizacionFieldUpdateOperationsInput = {
    set?: $Enums.SistemaAmortizacion;
};
export type ProductoCreateNestedOneWithoutPrestamosInput = {
    create?: Prisma.XOR<Prisma.ProductoCreateWithoutPrestamosInput, Prisma.ProductoUncheckedCreateWithoutPrestamosInput>;
    connectOrCreate?: Prisma.ProductoCreateOrConnectWithoutPrestamosInput;
    connect?: Prisma.ProductoWhereUniqueInput;
};
export type ProductoUpdateOneRequiredWithoutPrestamosNestedInput = {
    create?: Prisma.XOR<Prisma.ProductoCreateWithoutPrestamosInput, Prisma.ProductoUncheckedCreateWithoutPrestamosInput>;
    connectOrCreate?: Prisma.ProductoCreateOrConnectWithoutPrestamosInput;
    upsert?: Prisma.ProductoUpsertWithoutPrestamosInput;
    connect?: Prisma.ProductoWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProductoUpdateToOneWithWhereWithoutPrestamosInput, Prisma.ProductoUpdateWithoutPrestamosInput>, Prisma.ProductoUncheckedUpdateWithoutPrestamosInput>;
};
export type ProductoCreateWithoutPrestamosInput = {
    codigo: string;
    nombre: string;
    descripcion?: string | null;
    montoMinimo?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    montoMaximo?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    plazoMinimo?: number | null;
    plazoMaximo?: number | null;
    tasaMensualDefecto?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    sistemaDefecto?: $Enums.SistemaAmortizacion;
    activo?: boolean;
};
export type ProductoUncheckedCreateWithoutPrestamosInput = {
    id?: number;
    codigo: string;
    nombre: string;
    descripcion?: string | null;
    montoMinimo?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    montoMaximo?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    plazoMinimo?: number | null;
    plazoMaximo?: number | null;
    tasaMensualDefecto?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    sistemaDefecto?: $Enums.SistemaAmortizacion;
    activo?: boolean;
};
export type ProductoCreateOrConnectWithoutPrestamosInput = {
    where: Prisma.ProductoWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProductoCreateWithoutPrestamosInput, Prisma.ProductoUncheckedCreateWithoutPrestamosInput>;
};
export type ProductoUpsertWithoutPrestamosInput = {
    update: Prisma.XOR<Prisma.ProductoUpdateWithoutPrestamosInput, Prisma.ProductoUncheckedUpdateWithoutPrestamosInput>;
    create: Prisma.XOR<Prisma.ProductoCreateWithoutPrestamosInput, Prisma.ProductoUncheckedCreateWithoutPrestamosInput>;
    where?: Prisma.ProductoWhereInput;
};
export type ProductoUpdateToOneWithWhereWithoutPrestamosInput = {
    where?: Prisma.ProductoWhereInput;
    data: Prisma.XOR<Prisma.ProductoUpdateWithoutPrestamosInput, Prisma.ProductoUncheckedUpdateWithoutPrestamosInput>;
};
export type ProductoUpdateWithoutPrestamosInput = {
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    montoMinimo?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    montoMaximo?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    plazoMinimo?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    plazoMaximo?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tasaMensualDefecto?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    sistemaDefecto?: Prisma.EnumSistemaAmortizacionFieldUpdateOperationsInput | $Enums.SistemaAmortizacion;
    activo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type ProductoUncheckedUpdateWithoutPrestamosInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    montoMinimo?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    montoMaximo?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    plazoMinimo?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    plazoMaximo?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tasaMensualDefecto?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    sistemaDefecto?: Prisma.EnumSistemaAmortizacionFieldUpdateOperationsInput | $Enums.SistemaAmortizacion;
    activo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type ProductoCountOutputType = {
    prestamos: number;
};
export type ProductoCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    prestamos?: boolean | ProductoCountOutputTypeCountPrestamosArgs;
};
export type ProductoCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductoCountOutputTypeSelect<ExtArgs> | null;
};
export type ProductoCountOutputTypeCountPrestamosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PrestamoWhereInput;
};
export type ProductoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    codigo?: boolean;
    nombre?: boolean;
    descripcion?: boolean;
    montoMinimo?: boolean;
    montoMaximo?: boolean;
    plazoMinimo?: boolean;
    plazoMaximo?: boolean;
    tasaMensualDefecto?: boolean;
    sistemaDefecto?: boolean;
    activo?: boolean;
    prestamos?: boolean | Prisma.Producto$prestamosArgs<ExtArgs>;
    _count?: boolean | Prisma.ProductoCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["producto"]>;
export type ProductoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    codigo?: boolean;
    nombre?: boolean;
    descripcion?: boolean;
    montoMinimo?: boolean;
    montoMaximo?: boolean;
    plazoMinimo?: boolean;
    plazoMaximo?: boolean;
    tasaMensualDefecto?: boolean;
    sistemaDefecto?: boolean;
    activo?: boolean;
}, ExtArgs["result"]["producto"]>;
export type ProductoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    codigo?: boolean;
    nombre?: boolean;
    descripcion?: boolean;
    montoMinimo?: boolean;
    montoMaximo?: boolean;
    plazoMinimo?: boolean;
    plazoMaximo?: boolean;
    tasaMensualDefecto?: boolean;
    sistemaDefecto?: boolean;
    activo?: boolean;
}, ExtArgs["result"]["producto"]>;
export type ProductoSelectScalar = {
    id?: boolean;
    codigo?: boolean;
    nombre?: boolean;
    descripcion?: boolean;
    montoMinimo?: boolean;
    montoMaximo?: boolean;
    plazoMinimo?: boolean;
    plazoMaximo?: boolean;
    tasaMensualDefecto?: boolean;
    sistemaDefecto?: boolean;
    activo?: boolean;
};
export type ProductoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "codigo" | "nombre" | "descripcion" | "montoMinimo" | "montoMaximo" | "plazoMinimo" | "plazoMaximo" | "tasaMensualDefecto" | "sistemaDefecto" | "activo", ExtArgs["result"]["producto"]>;
export type ProductoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    prestamos?: boolean | Prisma.Producto$prestamosArgs<ExtArgs>;
    _count?: boolean | Prisma.ProductoCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ProductoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type ProductoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $ProductoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Producto";
    objects: {
        prestamos: Prisma.$PrestamoPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        codigo: string;
        nombre: string;
        descripcion: string | null;
        montoMinimo: runtime.Decimal | null;
        montoMaximo: runtime.Decimal | null;
        plazoMinimo: number | null;
        plazoMaximo: number | null;
        tasaMensualDefecto: runtime.Decimal | null;
        sistemaDefecto: $Enums.SistemaAmortizacion;
        activo: boolean;
    }, ExtArgs["result"]["producto"]>;
    composites: {};
};
export type ProductoGetPayload<S extends boolean | null | undefined | ProductoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ProductoPayload, S>;
export type ProductoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ProductoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ProductoCountAggregateInputType | true;
};
export interface ProductoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Producto'];
        meta: {
            name: 'Producto';
        };
    };
    findUnique<T extends ProductoFindUniqueArgs>(args: Prisma.SelectSubset<T, ProductoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ProductoClient<runtime.Types.Result.GetResult<Prisma.$ProductoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ProductoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ProductoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProductoClient<runtime.Types.Result.GetResult<Prisma.$ProductoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ProductoFindFirstArgs>(args?: Prisma.SelectSubset<T, ProductoFindFirstArgs<ExtArgs>>): Prisma.Prisma__ProductoClient<runtime.Types.Result.GetResult<Prisma.$ProductoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ProductoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ProductoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProductoClient<runtime.Types.Result.GetResult<Prisma.$ProductoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ProductoFindManyArgs>(args?: Prisma.SelectSubset<T, ProductoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProductoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ProductoCreateArgs>(args: Prisma.SelectSubset<T, ProductoCreateArgs<ExtArgs>>): Prisma.Prisma__ProductoClient<runtime.Types.Result.GetResult<Prisma.$ProductoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ProductoCreateManyArgs>(args?: Prisma.SelectSubset<T, ProductoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ProductoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ProductoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProductoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ProductoDeleteArgs>(args: Prisma.SelectSubset<T, ProductoDeleteArgs<ExtArgs>>): Prisma.Prisma__ProductoClient<runtime.Types.Result.GetResult<Prisma.$ProductoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ProductoUpdateArgs>(args: Prisma.SelectSubset<T, ProductoUpdateArgs<ExtArgs>>): Prisma.Prisma__ProductoClient<runtime.Types.Result.GetResult<Prisma.$ProductoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ProductoDeleteManyArgs>(args?: Prisma.SelectSubset<T, ProductoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ProductoUpdateManyArgs>(args: Prisma.SelectSubset<T, ProductoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ProductoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ProductoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProductoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ProductoUpsertArgs>(args: Prisma.SelectSubset<T, ProductoUpsertArgs<ExtArgs>>): Prisma.Prisma__ProductoClient<runtime.Types.Result.GetResult<Prisma.$ProductoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ProductoCountArgs>(args?: Prisma.Subset<T, ProductoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ProductoCountAggregateOutputType> : number>;
    aggregate<T extends ProductoAggregateArgs>(args: Prisma.Subset<T, ProductoAggregateArgs>): Prisma.PrismaPromise<GetProductoAggregateType<T>>;
    groupBy<T extends ProductoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ProductoGroupByArgs['orderBy'];
    } : {
        orderBy?: ProductoGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ProductoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ProductoFieldRefs;
}
export interface Prisma__ProductoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    prestamos<T extends Prisma.Producto$prestamosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Producto$prestamosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PrestamoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ProductoFieldRefs {
    readonly id: Prisma.FieldRef<"Producto", 'Int'>;
    readonly codigo: Prisma.FieldRef<"Producto", 'String'>;
    readonly nombre: Prisma.FieldRef<"Producto", 'String'>;
    readonly descripcion: Prisma.FieldRef<"Producto", 'String'>;
    readonly montoMinimo: Prisma.FieldRef<"Producto", 'Decimal'>;
    readonly montoMaximo: Prisma.FieldRef<"Producto", 'Decimal'>;
    readonly plazoMinimo: Prisma.FieldRef<"Producto", 'Int'>;
    readonly plazoMaximo: Prisma.FieldRef<"Producto", 'Int'>;
    readonly tasaMensualDefecto: Prisma.FieldRef<"Producto", 'Decimal'>;
    readonly sistemaDefecto: Prisma.FieldRef<"Producto", 'SistemaAmortizacion'>;
    readonly activo: Prisma.FieldRef<"Producto", 'Boolean'>;
}
export type ProductoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductoSelect<ExtArgs> | null;
    omit?: Prisma.ProductoOmit<ExtArgs> | null;
    include?: Prisma.ProductoInclude<ExtArgs> | null;
    where: Prisma.ProductoWhereUniqueInput;
};
export type ProductoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductoSelect<ExtArgs> | null;
    omit?: Prisma.ProductoOmit<ExtArgs> | null;
    include?: Prisma.ProductoInclude<ExtArgs> | null;
    where: Prisma.ProductoWhereUniqueInput;
};
export type ProductoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductoSelect<ExtArgs> | null;
    omit?: Prisma.ProductoOmit<ExtArgs> | null;
    include?: Prisma.ProductoInclude<ExtArgs> | null;
    where?: Prisma.ProductoWhereInput;
    orderBy?: Prisma.ProductoOrderByWithRelationInput | Prisma.ProductoOrderByWithRelationInput[];
    cursor?: Prisma.ProductoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProductoScalarFieldEnum | Prisma.ProductoScalarFieldEnum[];
};
export type ProductoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductoSelect<ExtArgs> | null;
    omit?: Prisma.ProductoOmit<ExtArgs> | null;
    include?: Prisma.ProductoInclude<ExtArgs> | null;
    where?: Prisma.ProductoWhereInput;
    orderBy?: Prisma.ProductoOrderByWithRelationInput | Prisma.ProductoOrderByWithRelationInput[];
    cursor?: Prisma.ProductoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProductoScalarFieldEnum | Prisma.ProductoScalarFieldEnum[];
};
export type ProductoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductoSelect<ExtArgs> | null;
    omit?: Prisma.ProductoOmit<ExtArgs> | null;
    include?: Prisma.ProductoInclude<ExtArgs> | null;
    where?: Prisma.ProductoWhereInput;
    orderBy?: Prisma.ProductoOrderByWithRelationInput | Prisma.ProductoOrderByWithRelationInput[];
    cursor?: Prisma.ProductoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProductoScalarFieldEnum | Prisma.ProductoScalarFieldEnum[];
};
export type ProductoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductoSelect<ExtArgs> | null;
    omit?: Prisma.ProductoOmit<ExtArgs> | null;
    include?: Prisma.ProductoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProductoCreateInput, Prisma.ProductoUncheckedCreateInput>;
};
export type ProductoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ProductoCreateManyInput | Prisma.ProductoCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ProductoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductoSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProductoOmit<ExtArgs> | null;
    data: Prisma.ProductoCreateManyInput | Prisma.ProductoCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ProductoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductoSelect<ExtArgs> | null;
    omit?: Prisma.ProductoOmit<ExtArgs> | null;
    include?: Prisma.ProductoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProductoUpdateInput, Prisma.ProductoUncheckedUpdateInput>;
    where: Prisma.ProductoWhereUniqueInput;
};
export type ProductoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ProductoUpdateManyMutationInput, Prisma.ProductoUncheckedUpdateManyInput>;
    where?: Prisma.ProductoWhereInput;
    limit?: number;
};
export type ProductoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductoSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProductoOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProductoUpdateManyMutationInput, Prisma.ProductoUncheckedUpdateManyInput>;
    where?: Prisma.ProductoWhereInput;
    limit?: number;
};
export type ProductoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductoSelect<ExtArgs> | null;
    omit?: Prisma.ProductoOmit<ExtArgs> | null;
    include?: Prisma.ProductoInclude<ExtArgs> | null;
    where: Prisma.ProductoWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProductoCreateInput, Prisma.ProductoUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ProductoUpdateInput, Prisma.ProductoUncheckedUpdateInput>;
};
export type ProductoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductoSelect<ExtArgs> | null;
    omit?: Prisma.ProductoOmit<ExtArgs> | null;
    include?: Prisma.ProductoInclude<ExtArgs> | null;
    where: Prisma.ProductoWhereUniqueInput;
};
export type ProductoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProductoWhereInput;
    limit?: number;
};
export type Producto$prestamosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PrestamoSelect<ExtArgs> | null;
    omit?: Prisma.PrestamoOmit<ExtArgs> | null;
    include?: Prisma.PrestamoInclude<ExtArgs> | null;
    where?: Prisma.PrestamoWhereInput;
    orderBy?: Prisma.PrestamoOrderByWithRelationInput | Prisma.PrestamoOrderByWithRelationInput[];
    cursor?: Prisma.PrestamoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PrestamoScalarFieldEnum | Prisma.PrestamoScalarFieldEnum[];
};
export type ProductoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductoSelect<ExtArgs> | null;
    omit?: Prisma.ProductoOmit<ExtArgs> | null;
    include?: Prisma.ProductoInclude<ExtArgs> | null;
};
