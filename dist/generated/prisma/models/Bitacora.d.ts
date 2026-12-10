import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type BitacoraModel = runtime.Types.Result.DefaultSelection<Prisma.$BitacoraPayload>;
export type AggregateBitacora = {
    _count: BitacoraCountAggregateOutputType | null;
    _avg: BitacoraAvgAggregateOutputType | null;
    _sum: BitacoraSumAggregateOutputType | null;
    _min: BitacoraMinAggregateOutputType | null;
    _max: BitacoraMaxAggregateOutputType | null;
};
export type BitacoraAvgAggregateOutputType = {
    id: number | null;
    usuarioId: number | null;
};
export type BitacoraSumAggregateOutputType = {
    id: bigint | null;
    usuarioId: number | null;
};
export type BitacoraMinAggregateOutputType = {
    id: bigint | null;
    usuarioId: number | null;
    accion: string | null;
    entidad: string | null;
    entidadId: string | null;
    ip: string | null;
    userAgent: string | null;
    fecha: Date | null;
};
export type BitacoraMaxAggregateOutputType = {
    id: bigint | null;
    usuarioId: number | null;
    accion: string | null;
    entidad: string | null;
    entidadId: string | null;
    ip: string | null;
    userAgent: string | null;
    fecha: Date | null;
};
export type BitacoraCountAggregateOutputType = {
    id: number;
    usuarioId: number;
    accion: number;
    entidad: number;
    entidadId: number;
    detalle: number;
    ip: number;
    userAgent: number;
    fecha: number;
    _all: number;
};
export type BitacoraAvgAggregateInputType = {
    id?: true;
    usuarioId?: true;
};
export type BitacoraSumAggregateInputType = {
    id?: true;
    usuarioId?: true;
};
export type BitacoraMinAggregateInputType = {
    id?: true;
    usuarioId?: true;
    accion?: true;
    entidad?: true;
    entidadId?: true;
    ip?: true;
    userAgent?: true;
    fecha?: true;
};
export type BitacoraMaxAggregateInputType = {
    id?: true;
    usuarioId?: true;
    accion?: true;
    entidad?: true;
    entidadId?: true;
    ip?: true;
    userAgent?: true;
    fecha?: true;
};
export type BitacoraCountAggregateInputType = {
    id?: true;
    usuarioId?: true;
    accion?: true;
    entidad?: true;
    entidadId?: true;
    detalle?: true;
    ip?: true;
    userAgent?: true;
    fecha?: true;
    _all?: true;
};
export type BitacoraAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BitacoraWhereInput;
    orderBy?: Prisma.BitacoraOrderByWithRelationInput | Prisma.BitacoraOrderByWithRelationInput[];
    cursor?: Prisma.BitacoraWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BitacoraCountAggregateInputType;
    _avg?: BitacoraAvgAggregateInputType;
    _sum?: BitacoraSumAggregateInputType;
    _min?: BitacoraMinAggregateInputType;
    _max?: BitacoraMaxAggregateInputType;
};
export type GetBitacoraAggregateType<T extends BitacoraAggregateArgs> = {
    [P in keyof T & keyof AggregateBitacora]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBitacora[P]> : Prisma.GetScalarType<T[P], AggregateBitacora[P]>;
};
export type BitacoraGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BitacoraWhereInput;
    orderBy?: Prisma.BitacoraOrderByWithAggregationInput | Prisma.BitacoraOrderByWithAggregationInput[];
    by: Prisma.BitacoraScalarFieldEnum[] | Prisma.BitacoraScalarFieldEnum;
    having?: Prisma.BitacoraScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BitacoraCountAggregateInputType | true;
    _avg?: BitacoraAvgAggregateInputType;
    _sum?: BitacoraSumAggregateInputType;
    _min?: BitacoraMinAggregateInputType;
    _max?: BitacoraMaxAggregateInputType;
};
export type BitacoraGroupByOutputType = {
    id: bigint;
    usuarioId: number | null;
    accion: string;
    entidad: string;
    entidadId: string | null;
    detalle: runtime.JsonValue | null;
    ip: string | null;
    userAgent: string | null;
    fecha: Date;
    _count: BitacoraCountAggregateOutputType | null;
    _avg: BitacoraAvgAggregateOutputType | null;
    _sum: BitacoraSumAggregateOutputType | null;
    _min: BitacoraMinAggregateOutputType | null;
    _max: BitacoraMaxAggregateOutputType | null;
};
export type GetBitacoraGroupByPayload<T extends BitacoraGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BitacoraGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BitacoraGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BitacoraGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BitacoraGroupByOutputType[P]>;
}>>;
export type BitacoraWhereInput = {
    AND?: Prisma.BitacoraWhereInput | Prisma.BitacoraWhereInput[];
    OR?: Prisma.BitacoraWhereInput[];
    NOT?: Prisma.BitacoraWhereInput | Prisma.BitacoraWhereInput[];
    id?: Prisma.BigIntFilter<"Bitacora"> | bigint | number;
    usuarioId?: Prisma.IntNullableFilter<"Bitacora"> | number | null;
    accion?: Prisma.StringFilter<"Bitacora"> | string;
    entidad?: Prisma.StringFilter<"Bitacora"> | string;
    entidadId?: Prisma.StringNullableFilter<"Bitacora"> | string | null;
    detalle?: Prisma.JsonNullableFilter<"Bitacora">;
    ip?: Prisma.StringNullableFilter<"Bitacora"> | string | null;
    userAgent?: Prisma.StringNullableFilter<"Bitacora"> | string | null;
    fecha?: Prisma.DateTimeFilter<"Bitacora"> | Date | string;
    usuario?: Prisma.XOR<Prisma.UsuarioNullableScalarRelationFilter, Prisma.UsuarioWhereInput> | null;
};
export type BitacoraOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrderInput | Prisma.SortOrder;
    accion?: Prisma.SortOrder;
    entidad?: Prisma.SortOrder;
    entidadId?: Prisma.SortOrderInput | Prisma.SortOrder;
    detalle?: Prisma.SortOrderInput | Prisma.SortOrder;
    ip?: Prisma.SortOrderInput | Prisma.SortOrder;
    userAgent?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    usuario?: Prisma.UsuarioOrderByWithRelationInput;
};
export type BitacoraWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    AND?: Prisma.BitacoraWhereInput | Prisma.BitacoraWhereInput[];
    OR?: Prisma.BitacoraWhereInput[];
    NOT?: Prisma.BitacoraWhereInput | Prisma.BitacoraWhereInput[];
    usuarioId?: Prisma.IntNullableFilter<"Bitacora"> | number | null;
    accion?: Prisma.StringFilter<"Bitacora"> | string;
    entidad?: Prisma.StringFilter<"Bitacora"> | string;
    entidadId?: Prisma.StringNullableFilter<"Bitacora"> | string | null;
    detalle?: Prisma.JsonNullableFilter<"Bitacora">;
    ip?: Prisma.StringNullableFilter<"Bitacora"> | string | null;
    userAgent?: Prisma.StringNullableFilter<"Bitacora"> | string | null;
    fecha?: Prisma.DateTimeFilter<"Bitacora"> | Date | string;
    usuario?: Prisma.XOR<Prisma.UsuarioNullableScalarRelationFilter, Prisma.UsuarioWhereInput> | null;
}, "id">;
export type BitacoraOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrderInput | Prisma.SortOrder;
    accion?: Prisma.SortOrder;
    entidad?: Prisma.SortOrder;
    entidadId?: Prisma.SortOrderInput | Prisma.SortOrder;
    detalle?: Prisma.SortOrderInput | Prisma.SortOrder;
    ip?: Prisma.SortOrderInput | Prisma.SortOrder;
    userAgent?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    _count?: Prisma.BitacoraCountOrderByAggregateInput;
    _avg?: Prisma.BitacoraAvgOrderByAggregateInput;
    _max?: Prisma.BitacoraMaxOrderByAggregateInput;
    _min?: Prisma.BitacoraMinOrderByAggregateInput;
    _sum?: Prisma.BitacoraSumOrderByAggregateInput;
};
export type BitacoraScalarWhereWithAggregatesInput = {
    AND?: Prisma.BitacoraScalarWhereWithAggregatesInput | Prisma.BitacoraScalarWhereWithAggregatesInput[];
    OR?: Prisma.BitacoraScalarWhereWithAggregatesInput[];
    NOT?: Prisma.BitacoraScalarWhereWithAggregatesInput | Prisma.BitacoraScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"Bitacora"> | bigint | number;
    usuarioId?: Prisma.IntNullableWithAggregatesFilter<"Bitacora"> | number | null;
    accion?: Prisma.StringWithAggregatesFilter<"Bitacora"> | string;
    entidad?: Prisma.StringWithAggregatesFilter<"Bitacora"> | string;
    entidadId?: Prisma.StringNullableWithAggregatesFilter<"Bitacora"> | string | null;
    detalle?: Prisma.JsonNullableWithAggregatesFilter<"Bitacora">;
    ip?: Prisma.StringNullableWithAggregatesFilter<"Bitacora"> | string | null;
    userAgent?: Prisma.StringNullableWithAggregatesFilter<"Bitacora"> | string | null;
    fecha?: Prisma.DateTimeWithAggregatesFilter<"Bitacora"> | Date | string;
};
export type BitacoraCreateInput = {
    id?: bigint | number;
    accion: string;
    entidad: string;
    entidadId?: string | null;
    detalle?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ip?: string | null;
    userAgent?: string | null;
    fecha?: Date | string;
    usuario?: Prisma.UsuarioCreateNestedOneWithoutBitacoraInput;
};
export type BitacoraUncheckedCreateInput = {
    id?: bigint | number;
    usuarioId?: number | null;
    accion: string;
    entidad: string;
    entidadId?: string | null;
    detalle?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ip?: string | null;
    userAgent?: string | null;
    fecha?: Date | string;
};
export type BitacoraUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    accion?: Prisma.StringFieldUpdateOperationsInput | string;
    entidad?: Prisma.StringFieldUpdateOperationsInput | string;
    entidadId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    detalle?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    usuario?: Prisma.UsuarioUpdateOneWithoutBitacoraNestedInput;
};
export type BitacoraUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    usuarioId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    accion?: Prisma.StringFieldUpdateOperationsInput | string;
    entidad?: Prisma.StringFieldUpdateOperationsInput | string;
    entidadId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    detalle?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BitacoraCreateManyInput = {
    id?: bigint | number;
    usuarioId?: number | null;
    accion: string;
    entidad: string;
    entidadId?: string | null;
    detalle?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ip?: string | null;
    userAgent?: string | null;
    fecha?: Date | string;
};
export type BitacoraUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    accion?: Prisma.StringFieldUpdateOperationsInput | string;
    entidad?: Prisma.StringFieldUpdateOperationsInput | string;
    entidadId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    detalle?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BitacoraUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    usuarioId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    accion?: Prisma.StringFieldUpdateOperationsInput | string;
    entidad?: Prisma.StringFieldUpdateOperationsInput | string;
    entidadId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    detalle?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BitacoraListRelationFilter = {
    every?: Prisma.BitacoraWhereInput;
    some?: Prisma.BitacoraWhereInput;
    none?: Prisma.BitacoraWhereInput;
};
export type BitacoraOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type BitacoraCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    accion?: Prisma.SortOrder;
    entidad?: Prisma.SortOrder;
    entidadId?: Prisma.SortOrder;
    detalle?: Prisma.SortOrder;
    ip?: Prisma.SortOrder;
    userAgent?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
};
export type BitacoraAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
};
export type BitacoraMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    accion?: Prisma.SortOrder;
    entidad?: Prisma.SortOrder;
    entidadId?: Prisma.SortOrder;
    ip?: Prisma.SortOrder;
    userAgent?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
};
export type BitacoraMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    accion?: Prisma.SortOrder;
    entidad?: Prisma.SortOrder;
    entidadId?: Prisma.SortOrder;
    ip?: Prisma.SortOrder;
    userAgent?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
};
export type BitacoraSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
};
export type BitacoraCreateNestedManyWithoutUsuarioInput = {
    create?: Prisma.XOR<Prisma.BitacoraCreateWithoutUsuarioInput, Prisma.BitacoraUncheckedCreateWithoutUsuarioInput> | Prisma.BitacoraCreateWithoutUsuarioInput[] | Prisma.BitacoraUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.BitacoraCreateOrConnectWithoutUsuarioInput | Prisma.BitacoraCreateOrConnectWithoutUsuarioInput[];
    createMany?: Prisma.BitacoraCreateManyUsuarioInputEnvelope;
    connect?: Prisma.BitacoraWhereUniqueInput | Prisma.BitacoraWhereUniqueInput[];
};
export type BitacoraUncheckedCreateNestedManyWithoutUsuarioInput = {
    create?: Prisma.XOR<Prisma.BitacoraCreateWithoutUsuarioInput, Prisma.BitacoraUncheckedCreateWithoutUsuarioInput> | Prisma.BitacoraCreateWithoutUsuarioInput[] | Prisma.BitacoraUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.BitacoraCreateOrConnectWithoutUsuarioInput | Prisma.BitacoraCreateOrConnectWithoutUsuarioInput[];
    createMany?: Prisma.BitacoraCreateManyUsuarioInputEnvelope;
    connect?: Prisma.BitacoraWhereUniqueInput | Prisma.BitacoraWhereUniqueInput[];
};
export type BitacoraUpdateManyWithoutUsuarioNestedInput = {
    create?: Prisma.XOR<Prisma.BitacoraCreateWithoutUsuarioInput, Prisma.BitacoraUncheckedCreateWithoutUsuarioInput> | Prisma.BitacoraCreateWithoutUsuarioInput[] | Prisma.BitacoraUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.BitacoraCreateOrConnectWithoutUsuarioInput | Prisma.BitacoraCreateOrConnectWithoutUsuarioInput[];
    upsert?: Prisma.BitacoraUpsertWithWhereUniqueWithoutUsuarioInput | Prisma.BitacoraUpsertWithWhereUniqueWithoutUsuarioInput[];
    createMany?: Prisma.BitacoraCreateManyUsuarioInputEnvelope;
    set?: Prisma.BitacoraWhereUniqueInput | Prisma.BitacoraWhereUniqueInput[];
    disconnect?: Prisma.BitacoraWhereUniqueInput | Prisma.BitacoraWhereUniqueInput[];
    delete?: Prisma.BitacoraWhereUniqueInput | Prisma.BitacoraWhereUniqueInput[];
    connect?: Prisma.BitacoraWhereUniqueInput | Prisma.BitacoraWhereUniqueInput[];
    update?: Prisma.BitacoraUpdateWithWhereUniqueWithoutUsuarioInput | Prisma.BitacoraUpdateWithWhereUniqueWithoutUsuarioInput[];
    updateMany?: Prisma.BitacoraUpdateManyWithWhereWithoutUsuarioInput | Prisma.BitacoraUpdateManyWithWhereWithoutUsuarioInput[];
    deleteMany?: Prisma.BitacoraScalarWhereInput | Prisma.BitacoraScalarWhereInput[];
};
export type BitacoraUncheckedUpdateManyWithoutUsuarioNestedInput = {
    create?: Prisma.XOR<Prisma.BitacoraCreateWithoutUsuarioInput, Prisma.BitacoraUncheckedCreateWithoutUsuarioInput> | Prisma.BitacoraCreateWithoutUsuarioInput[] | Prisma.BitacoraUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.BitacoraCreateOrConnectWithoutUsuarioInput | Prisma.BitacoraCreateOrConnectWithoutUsuarioInput[];
    upsert?: Prisma.BitacoraUpsertWithWhereUniqueWithoutUsuarioInput | Prisma.BitacoraUpsertWithWhereUniqueWithoutUsuarioInput[];
    createMany?: Prisma.BitacoraCreateManyUsuarioInputEnvelope;
    set?: Prisma.BitacoraWhereUniqueInput | Prisma.BitacoraWhereUniqueInput[];
    disconnect?: Prisma.BitacoraWhereUniqueInput | Prisma.BitacoraWhereUniqueInput[];
    delete?: Prisma.BitacoraWhereUniqueInput | Prisma.BitacoraWhereUniqueInput[];
    connect?: Prisma.BitacoraWhereUniqueInput | Prisma.BitacoraWhereUniqueInput[];
    update?: Prisma.BitacoraUpdateWithWhereUniqueWithoutUsuarioInput | Prisma.BitacoraUpdateWithWhereUniqueWithoutUsuarioInput[];
    updateMany?: Prisma.BitacoraUpdateManyWithWhereWithoutUsuarioInput | Prisma.BitacoraUpdateManyWithWhereWithoutUsuarioInput[];
    deleteMany?: Prisma.BitacoraScalarWhereInput | Prisma.BitacoraScalarWhereInput[];
};
export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number;
    increment?: bigint | number;
    decrement?: bigint | number;
    multiply?: bigint | number;
    divide?: bigint | number;
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type BitacoraCreateWithoutUsuarioInput = {
    id?: bigint | number;
    accion: string;
    entidad: string;
    entidadId?: string | null;
    detalle?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ip?: string | null;
    userAgent?: string | null;
    fecha?: Date | string;
};
export type BitacoraUncheckedCreateWithoutUsuarioInput = {
    id?: bigint | number;
    accion: string;
    entidad: string;
    entidadId?: string | null;
    detalle?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ip?: string | null;
    userAgent?: string | null;
    fecha?: Date | string;
};
export type BitacoraCreateOrConnectWithoutUsuarioInput = {
    where: Prisma.BitacoraWhereUniqueInput;
    create: Prisma.XOR<Prisma.BitacoraCreateWithoutUsuarioInput, Prisma.BitacoraUncheckedCreateWithoutUsuarioInput>;
};
export type BitacoraCreateManyUsuarioInputEnvelope = {
    data: Prisma.BitacoraCreateManyUsuarioInput | Prisma.BitacoraCreateManyUsuarioInput[];
    skipDuplicates?: boolean;
};
export type BitacoraUpsertWithWhereUniqueWithoutUsuarioInput = {
    where: Prisma.BitacoraWhereUniqueInput;
    update: Prisma.XOR<Prisma.BitacoraUpdateWithoutUsuarioInput, Prisma.BitacoraUncheckedUpdateWithoutUsuarioInput>;
    create: Prisma.XOR<Prisma.BitacoraCreateWithoutUsuarioInput, Prisma.BitacoraUncheckedCreateWithoutUsuarioInput>;
};
export type BitacoraUpdateWithWhereUniqueWithoutUsuarioInput = {
    where: Prisma.BitacoraWhereUniqueInput;
    data: Prisma.XOR<Prisma.BitacoraUpdateWithoutUsuarioInput, Prisma.BitacoraUncheckedUpdateWithoutUsuarioInput>;
};
export type BitacoraUpdateManyWithWhereWithoutUsuarioInput = {
    where: Prisma.BitacoraScalarWhereInput;
    data: Prisma.XOR<Prisma.BitacoraUpdateManyMutationInput, Prisma.BitacoraUncheckedUpdateManyWithoutUsuarioInput>;
};
export type BitacoraScalarWhereInput = {
    AND?: Prisma.BitacoraScalarWhereInput | Prisma.BitacoraScalarWhereInput[];
    OR?: Prisma.BitacoraScalarWhereInput[];
    NOT?: Prisma.BitacoraScalarWhereInput | Prisma.BitacoraScalarWhereInput[];
    id?: Prisma.BigIntFilter<"Bitacora"> | bigint | number;
    usuarioId?: Prisma.IntNullableFilter<"Bitacora"> | number | null;
    accion?: Prisma.StringFilter<"Bitacora"> | string;
    entidad?: Prisma.StringFilter<"Bitacora"> | string;
    entidadId?: Prisma.StringNullableFilter<"Bitacora"> | string | null;
    detalle?: Prisma.JsonNullableFilter<"Bitacora">;
    ip?: Prisma.StringNullableFilter<"Bitacora"> | string | null;
    userAgent?: Prisma.StringNullableFilter<"Bitacora"> | string | null;
    fecha?: Prisma.DateTimeFilter<"Bitacora"> | Date | string;
};
export type BitacoraCreateManyUsuarioInput = {
    id?: bigint | number;
    accion: string;
    entidad: string;
    entidadId?: string | null;
    detalle?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ip?: string | null;
    userAgent?: string | null;
    fecha?: Date | string;
};
export type BitacoraUpdateWithoutUsuarioInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    accion?: Prisma.StringFieldUpdateOperationsInput | string;
    entidad?: Prisma.StringFieldUpdateOperationsInput | string;
    entidadId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    detalle?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BitacoraUncheckedUpdateWithoutUsuarioInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    accion?: Prisma.StringFieldUpdateOperationsInput | string;
    entidad?: Prisma.StringFieldUpdateOperationsInput | string;
    entidadId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    detalle?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BitacoraUncheckedUpdateManyWithoutUsuarioInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    accion?: Prisma.StringFieldUpdateOperationsInput | string;
    entidad?: Prisma.StringFieldUpdateOperationsInput | string;
    entidadId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    detalle?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BitacoraSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    usuarioId?: boolean;
    accion?: boolean;
    entidad?: boolean;
    entidadId?: boolean;
    detalle?: boolean;
    ip?: boolean;
    userAgent?: boolean;
    fecha?: boolean;
    usuario?: boolean | Prisma.Bitacora$usuarioArgs<ExtArgs>;
}, ExtArgs["result"]["bitacora"]>;
export type BitacoraSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    usuarioId?: boolean;
    accion?: boolean;
    entidad?: boolean;
    entidadId?: boolean;
    detalle?: boolean;
    ip?: boolean;
    userAgent?: boolean;
    fecha?: boolean;
    usuario?: boolean | Prisma.Bitacora$usuarioArgs<ExtArgs>;
}, ExtArgs["result"]["bitacora"]>;
export type BitacoraSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    usuarioId?: boolean;
    accion?: boolean;
    entidad?: boolean;
    entidadId?: boolean;
    detalle?: boolean;
    ip?: boolean;
    userAgent?: boolean;
    fecha?: boolean;
    usuario?: boolean | Prisma.Bitacora$usuarioArgs<ExtArgs>;
}, ExtArgs["result"]["bitacora"]>;
export type BitacoraSelectScalar = {
    id?: boolean;
    usuarioId?: boolean;
    accion?: boolean;
    entidad?: boolean;
    entidadId?: boolean;
    detalle?: boolean;
    ip?: boolean;
    userAgent?: boolean;
    fecha?: boolean;
};
export type BitacoraOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "usuarioId" | "accion" | "entidad" | "entidadId" | "detalle" | "ip" | "userAgent" | "fecha", ExtArgs["result"]["bitacora"]>;
export type BitacoraInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    usuario?: boolean | Prisma.Bitacora$usuarioArgs<ExtArgs>;
};
export type BitacoraIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    usuario?: boolean | Prisma.Bitacora$usuarioArgs<ExtArgs>;
};
export type BitacoraIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    usuario?: boolean | Prisma.Bitacora$usuarioArgs<ExtArgs>;
};
export type $BitacoraPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Bitacora";
    objects: {
        usuario: Prisma.$UsuarioPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        usuarioId: number | null;
        accion: string;
        entidad: string;
        entidadId: string | null;
        detalle: runtime.JsonValue | null;
        ip: string | null;
        userAgent: string | null;
        fecha: Date;
    }, ExtArgs["result"]["bitacora"]>;
    composites: {};
};
export type BitacoraGetPayload<S extends boolean | null | undefined | BitacoraDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$BitacoraPayload, S>;
export type BitacoraCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<BitacoraFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BitacoraCountAggregateInputType | true;
};
export interface BitacoraDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Bitacora'];
        meta: {
            name: 'Bitacora';
        };
    };
    findUnique<T extends BitacoraFindUniqueArgs>(args: Prisma.SelectSubset<T, BitacoraFindUniqueArgs<ExtArgs>>): Prisma.Prisma__BitacoraClient<runtime.Types.Result.GetResult<Prisma.$BitacoraPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends BitacoraFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, BitacoraFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__BitacoraClient<runtime.Types.Result.GetResult<Prisma.$BitacoraPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends BitacoraFindFirstArgs>(args?: Prisma.SelectSubset<T, BitacoraFindFirstArgs<ExtArgs>>): Prisma.Prisma__BitacoraClient<runtime.Types.Result.GetResult<Prisma.$BitacoraPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends BitacoraFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, BitacoraFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__BitacoraClient<runtime.Types.Result.GetResult<Prisma.$BitacoraPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends BitacoraFindManyArgs>(args?: Prisma.SelectSubset<T, BitacoraFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BitacoraPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends BitacoraCreateArgs>(args: Prisma.SelectSubset<T, BitacoraCreateArgs<ExtArgs>>): Prisma.Prisma__BitacoraClient<runtime.Types.Result.GetResult<Prisma.$BitacoraPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends BitacoraCreateManyArgs>(args?: Prisma.SelectSubset<T, BitacoraCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends BitacoraCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, BitacoraCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BitacoraPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends BitacoraDeleteArgs>(args: Prisma.SelectSubset<T, BitacoraDeleteArgs<ExtArgs>>): Prisma.Prisma__BitacoraClient<runtime.Types.Result.GetResult<Prisma.$BitacoraPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends BitacoraUpdateArgs>(args: Prisma.SelectSubset<T, BitacoraUpdateArgs<ExtArgs>>): Prisma.Prisma__BitacoraClient<runtime.Types.Result.GetResult<Prisma.$BitacoraPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends BitacoraDeleteManyArgs>(args?: Prisma.SelectSubset<T, BitacoraDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends BitacoraUpdateManyArgs>(args: Prisma.SelectSubset<T, BitacoraUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends BitacoraUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, BitacoraUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BitacoraPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends BitacoraUpsertArgs>(args: Prisma.SelectSubset<T, BitacoraUpsertArgs<ExtArgs>>): Prisma.Prisma__BitacoraClient<runtime.Types.Result.GetResult<Prisma.$BitacoraPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends BitacoraCountArgs>(args?: Prisma.Subset<T, BitacoraCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BitacoraCountAggregateOutputType> : number>;
    aggregate<T extends BitacoraAggregateArgs>(args: Prisma.Subset<T, BitacoraAggregateArgs>): Prisma.PrismaPromise<GetBitacoraAggregateType<T>>;
    groupBy<T extends BitacoraGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: BitacoraGroupByArgs['orderBy'];
    } : {
        orderBy?: BitacoraGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, BitacoraGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBitacoraGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: BitacoraFieldRefs;
}
export interface Prisma__BitacoraClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    usuario<T extends Prisma.Bitacora$usuarioArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Bitacora$usuarioArgs<ExtArgs>>): Prisma.Prisma__UsuarioClient<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface BitacoraFieldRefs {
    readonly id: Prisma.FieldRef<"Bitacora", 'BigInt'>;
    readonly usuarioId: Prisma.FieldRef<"Bitacora", 'Int'>;
    readonly accion: Prisma.FieldRef<"Bitacora", 'String'>;
    readonly entidad: Prisma.FieldRef<"Bitacora", 'String'>;
    readonly entidadId: Prisma.FieldRef<"Bitacora", 'String'>;
    readonly detalle: Prisma.FieldRef<"Bitacora", 'Json'>;
    readonly ip: Prisma.FieldRef<"Bitacora", 'String'>;
    readonly userAgent: Prisma.FieldRef<"Bitacora", 'String'>;
    readonly fecha: Prisma.FieldRef<"Bitacora", 'DateTime'>;
}
export type BitacoraFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BitacoraSelect<ExtArgs> | null;
    omit?: Prisma.BitacoraOmit<ExtArgs> | null;
    include?: Prisma.BitacoraInclude<ExtArgs> | null;
    where: Prisma.BitacoraWhereUniqueInput;
};
export type BitacoraFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BitacoraSelect<ExtArgs> | null;
    omit?: Prisma.BitacoraOmit<ExtArgs> | null;
    include?: Prisma.BitacoraInclude<ExtArgs> | null;
    where: Prisma.BitacoraWhereUniqueInput;
};
export type BitacoraFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BitacoraSelect<ExtArgs> | null;
    omit?: Prisma.BitacoraOmit<ExtArgs> | null;
    include?: Prisma.BitacoraInclude<ExtArgs> | null;
    where?: Prisma.BitacoraWhereInput;
    orderBy?: Prisma.BitacoraOrderByWithRelationInput | Prisma.BitacoraOrderByWithRelationInput[];
    cursor?: Prisma.BitacoraWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BitacoraScalarFieldEnum | Prisma.BitacoraScalarFieldEnum[];
};
export type BitacoraFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BitacoraSelect<ExtArgs> | null;
    omit?: Prisma.BitacoraOmit<ExtArgs> | null;
    include?: Prisma.BitacoraInclude<ExtArgs> | null;
    where?: Prisma.BitacoraWhereInput;
    orderBy?: Prisma.BitacoraOrderByWithRelationInput | Prisma.BitacoraOrderByWithRelationInput[];
    cursor?: Prisma.BitacoraWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BitacoraScalarFieldEnum | Prisma.BitacoraScalarFieldEnum[];
};
export type BitacoraFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BitacoraSelect<ExtArgs> | null;
    omit?: Prisma.BitacoraOmit<ExtArgs> | null;
    include?: Prisma.BitacoraInclude<ExtArgs> | null;
    where?: Prisma.BitacoraWhereInput;
    orderBy?: Prisma.BitacoraOrderByWithRelationInput | Prisma.BitacoraOrderByWithRelationInput[];
    cursor?: Prisma.BitacoraWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BitacoraScalarFieldEnum | Prisma.BitacoraScalarFieldEnum[];
};
export type BitacoraCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BitacoraSelect<ExtArgs> | null;
    omit?: Prisma.BitacoraOmit<ExtArgs> | null;
    include?: Prisma.BitacoraInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BitacoraCreateInput, Prisma.BitacoraUncheckedCreateInput>;
};
export type BitacoraCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.BitacoraCreateManyInput | Prisma.BitacoraCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BitacoraCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BitacoraSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BitacoraOmit<ExtArgs> | null;
    data: Prisma.BitacoraCreateManyInput | Prisma.BitacoraCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.BitacoraIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type BitacoraUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BitacoraSelect<ExtArgs> | null;
    omit?: Prisma.BitacoraOmit<ExtArgs> | null;
    include?: Prisma.BitacoraInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BitacoraUpdateInput, Prisma.BitacoraUncheckedUpdateInput>;
    where: Prisma.BitacoraWhereUniqueInput;
};
export type BitacoraUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.BitacoraUpdateManyMutationInput, Prisma.BitacoraUncheckedUpdateManyInput>;
    where?: Prisma.BitacoraWhereInput;
    limit?: number;
};
export type BitacoraUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BitacoraSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BitacoraOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BitacoraUpdateManyMutationInput, Prisma.BitacoraUncheckedUpdateManyInput>;
    where?: Prisma.BitacoraWhereInput;
    limit?: number;
    include?: Prisma.BitacoraIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type BitacoraUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BitacoraSelect<ExtArgs> | null;
    omit?: Prisma.BitacoraOmit<ExtArgs> | null;
    include?: Prisma.BitacoraInclude<ExtArgs> | null;
    where: Prisma.BitacoraWhereUniqueInput;
    create: Prisma.XOR<Prisma.BitacoraCreateInput, Prisma.BitacoraUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.BitacoraUpdateInput, Prisma.BitacoraUncheckedUpdateInput>;
};
export type BitacoraDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BitacoraSelect<ExtArgs> | null;
    omit?: Prisma.BitacoraOmit<ExtArgs> | null;
    include?: Prisma.BitacoraInclude<ExtArgs> | null;
    where: Prisma.BitacoraWhereUniqueInput;
};
export type BitacoraDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BitacoraWhereInput;
    limit?: number;
};
export type Bitacora$usuarioArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UsuarioSelect<ExtArgs> | null;
    omit?: Prisma.UsuarioOmit<ExtArgs> | null;
    include?: Prisma.UsuarioInclude<ExtArgs> | null;
    where?: Prisma.UsuarioWhereInput;
};
export type BitacoraDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BitacoraSelect<ExtArgs> | null;
    omit?: Prisma.BitacoraOmit<ExtArgs> | null;
    include?: Prisma.BitacoraInclude<ExtArgs> | null;
};
