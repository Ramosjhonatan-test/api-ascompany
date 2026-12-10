import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PrestamoGaranteModel = runtime.Types.Result.DefaultSelection<Prisma.$PrestamoGarantePayload>;
export type AggregatePrestamoGarante = {
    _count: PrestamoGaranteCountAggregateOutputType | null;
    _avg: PrestamoGaranteAvgAggregateOutputType | null;
    _sum: PrestamoGaranteSumAggregateOutputType | null;
    _min: PrestamoGaranteMinAggregateOutputType | null;
    _max: PrestamoGaranteMaxAggregateOutputType | null;
};
export type PrestamoGaranteAvgAggregateOutputType = {
    prestamoId: number | null;
    garanteId: number | null;
};
export type PrestamoGaranteSumAggregateOutputType = {
    prestamoId: number | null;
    garanteId: number | null;
};
export type PrestamoGaranteMinAggregateOutputType = {
    prestamoId: number | null;
    garanteId: number | null;
    relacion: string | null;
};
export type PrestamoGaranteMaxAggregateOutputType = {
    prestamoId: number | null;
    garanteId: number | null;
    relacion: string | null;
};
export type PrestamoGaranteCountAggregateOutputType = {
    prestamoId: number;
    garanteId: number;
    relacion: number;
    _all: number;
};
export type PrestamoGaranteAvgAggregateInputType = {
    prestamoId?: true;
    garanteId?: true;
};
export type PrestamoGaranteSumAggregateInputType = {
    prestamoId?: true;
    garanteId?: true;
};
export type PrestamoGaranteMinAggregateInputType = {
    prestamoId?: true;
    garanteId?: true;
    relacion?: true;
};
export type PrestamoGaranteMaxAggregateInputType = {
    prestamoId?: true;
    garanteId?: true;
    relacion?: true;
};
export type PrestamoGaranteCountAggregateInputType = {
    prestamoId?: true;
    garanteId?: true;
    relacion?: true;
    _all?: true;
};
export type PrestamoGaranteAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PrestamoGaranteWhereInput;
    orderBy?: Prisma.PrestamoGaranteOrderByWithRelationInput | Prisma.PrestamoGaranteOrderByWithRelationInput[];
    cursor?: Prisma.PrestamoGaranteWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PrestamoGaranteCountAggregateInputType;
    _avg?: PrestamoGaranteAvgAggregateInputType;
    _sum?: PrestamoGaranteSumAggregateInputType;
    _min?: PrestamoGaranteMinAggregateInputType;
    _max?: PrestamoGaranteMaxAggregateInputType;
};
export type GetPrestamoGaranteAggregateType<T extends PrestamoGaranteAggregateArgs> = {
    [P in keyof T & keyof AggregatePrestamoGarante]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePrestamoGarante[P]> : Prisma.GetScalarType<T[P], AggregatePrestamoGarante[P]>;
};
export type PrestamoGaranteGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PrestamoGaranteWhereInput;
    orderBy?: Prisma.PrestamoGaranteOrderByWithAggregationInput | Prisma.PrestamoGaranteOrderByWithAggregationInput[];
    by: Prisma.PrestamoGaranteScalarFieldEnum[] | Prisma.PrestamoGaranteScalarFieldEnum;
    having?: Prisma.PrestamoGaranteScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PrestamoGaranteCountAggregateInputType | true;
    _avg?: PrestamoGaranteAvgAggregateInputType;
    _sum?: PrestamoGaranteSumAggregateInputType;
    _min?: PrestamoGaranteMinAggregateInputType;
    _max?: PrestamoGaranteMaxAggregateInputType;
};
export type PrestamoGaranteGroupByOutputType = {
    prestamoId: number;
    garanteId: number;
    relacion: string | null;
    _count: PrestamoGaranteCountAggregateOutputType | null;
    _avg: PrestamoGaranteAvgAggregateOutputType | null;
    _sum: PrestamoGaranteSumAggregateOutputType | null;
    _min: PrestamoGaranteMinAggregateOutputType | null;
    _max: PrestamoGaranteMaxAggregateOutputType | null;
};
export type GetPrestamoGaranteGroupByPayload<T extends PrestamoGaranteGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PrestamoGaranteGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PrestamoGaranteGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PrestamoGaranteGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PrestamoGaranteGroupByOutputType[P]>;
}>>;
export type PrestamoGaranteWhereInput = {
    AND?: Prisma.PrestamoGaranteWhereInput | Prisma.PrestamoGaranteWhereInput[];
    OR?: Prisma.PrestamoGaranteWhereInput[];
    NOT?: Prisma.PrestamoGaranteWhereInput | Prisma.PrestamoGaranteWhereInput[];
    prestamoId?: Prisma.IntFilter<"PrestamoGarante"> | number;
    garanteId?: Prisma.IntFilter<"PrestamoGarante"> | number;
    relacion?: Prisma.StringNullableFilter<"PrestamoGarante"> | string | null;
    prestamo?: Prisma.XOR<Prisma.PrestamoScalarRelationFilter, Prisma.PrestamoWhereInput>;
    garante?: Prisma.XOR<Prisma.GaranteScalarRelationFilter, Prisma.GaranteWhereInput>;
};
export type PrestamoGaranteOrderByWithRelationInput = {
    prestamoId?: Prisma.SortOrder;
    garanteId?: Prisma.SortOrder;
    relacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    prestamo?: Prisma.PrestamoOrderByWithRelationInput;
    garante?: Prisma.GaranteOrderByWithRelationInput;
};
export type PrestamoGaranteWhereUniqueInput = Prisma.AtLeast<{
    prestamoId_garanteId?: Prisma.PrestamoGarantePrestamoIdGaranteIdCompoundUniqueInput;
    AND?: Prisma.PrestamoGaranteWhereInput | Prisma.PrestamoGaranteWhereInput[];
    OR?: Prisma.PrestamoGaranteWhereInput[];
    NOT?: Prisma.PrestamoGaranteWhereInput | Prisma.PrestamoGaranteWhereInput[];
    prestamoId?: Prisma.IntFilter<"PrestamoGarante"> | number;
    garanteId?: Prisma.IntFilter<"PrestamoGarante"> | number;
    relacion?: Prisma.StringNullableFilter<"PrestamoGarante"> | string | null;
    prestamo?: Prisma.XOR<Prisma.PrestamoScalarRelationFilter, Prisma.PrestamoWhereInput>;
    garante?: Prisma.XOR<Prisma.GaranteScalarRelationFilter, Prisma.GaranteWhereInput>;
}, "prestamoId_garanteId">;
export type PrestamoGaranteOrderByWithAggregationInput = {
    prestamoId?: Prisma.SortOrder;
    garanteId?: Prisma.SortOrder;
    relacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.PrestamoGaranteCountOrderByAggregateInput;
    _avg?: Prisma.PrestamoGaranteAvgOrderByAggregateInput;
    _max?: Prisma.PrestamoGaranteMaxOrderByAggregateInput;
    _min?: Prisma.PrestamoGaranteMinOrderByAggregateInput;
    _sum?: Prisma.PrestamoGaranteSumOrderByAggregateInput;
};
export type PrestamoGaranteScalarWhereWithAggregatesInput = {
    AND?: Prisma.PrestamoGaranteScalarWhereWithAggregatesInput | Prisma.PrestamoGaranteScalarWhereWithAggregatesInput[];
    OR?: Prisma.PrestamoGaranteScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PrestamoGaranteScalarWhereWithAggregatesInput | Prisma.PrestamoGaranteScalarWhereWithAggregatesInput[];
    prestamoId?: Prisma.IntWithAggregatesFilter<"PrestamoGarante"> | number;
    garanteId?: Prisma.IntWithAggregatesFilter<"PrestamoGarante"> | number;
    relacion?: Prisma.StringNullableWithAggregatesFilter<"PrestamoGarante"> | string | null;
};
export type PrestamoGaranteCreateInput = {
    relacion?: string | null;
    prestamo: Prisma.PrestamoCreateNestedOneWithoutGarantesInput;
    garante: Prisma.GaranteCreateNestedOneWithoutPrestamosInput;
};
export type PrestamoGaranteUncheckedCreateInput = {
    prestamoId: number;
    garanteId: number;
    relacion?: string | null;
};
export type PrestamoGaranteUpdateInput = {
    relacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    prestamo?: Prisma.PrestamoUpdateOneRequiredWithoutGarantesNestedInput;
    garante?: Prisma.GaranteUpdateOneRequiredWithoutPrestamosNestedInput;
};
export type PrestamoGaranteUncheckedUpdateInput = {
    prestamoId?: Prisma.IntFieldUpdateOperationsInput | number;
    garanteId?: Prisma.IntFieldUpdateOperationsInput | number;
    relacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PrestamoGaranteCreateManyInput = {
    prestamoId: number;
    garanteId: number;
    relacion?: string | null;
};
export type PrestamoGaranteUpdateManyMutationInput = {
    relacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PrestamoGaranteUncheckedUpdateManyInput = {
    prestamoId?: Prisma.IntFieldUpdateOperationsInput | number;
    garanteId?: Prisma.IntFieldUpdateOperationsInput | number;
    relacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PrestamoGaranteListRelationFilter = {
    every?: Prisma.PrestamoGaranteWhereInput;
    some?: Prisma.PrestamoGaranteWhereInput;
    none?: Prisma.PrestamoGaranteWhereInput;
};
export type PrestamoGaranteOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PrestamoGarantePrestamoIdGaranteIdCompoundUniqueInput = {
    prestamoId: number;
    garanteId: number;
};
export type PrestamoGaranteCountOrderByAggregateInput = {
    prestamoId?: Prisma.SortOrder;
    garanteId?: Prisma.SortOrder;
    relacion?: Prisma.SortOrder;
};
export type PrestamoGaranteAvgOrderByAggregateInput = {
    prestamoId?: Prisma.SortOrder;
    garanteId?: Prisma.SortOrder;
};
export type PrestamoGaranteMaxOrderByAggregateInput = {
    prestamoId?: Prisma.SortOrder;
    garanteId?: Prisma.SortOrder;
    relacion?: Prisma.SortOrder;
};
export type PrestamoGaranteMinOrderByAggregateInput = {
    prestamoId?: Prisma.SortOrder;
    garanteId?: Prisma.SortOrder;
    relacion?: Prisma.SortOrder;
};
export type PrestamoGaranteSumOrderByAggregateInput = {
    prestamoId?: Prisma.SortOrder;
    garanteId?: Prisma.SortOrder;
};
export type PrestamoGaranteCreateNestedManyWithoutGaranteInput = {
    create?: Prisma.XOR<Prisma.PrestamoGaranteCreateWithoutGaranteInput, Prisma.PrestamoGaranteUncheckedCreateWithoutGaranteInput> | Prisma.PrestamoGaranteCreateWithoutGaranteInput[] | Prisma.PrestamoGaranteUncheckedCreateWithoutGaranteInput[];
    connectOrCreate?: Prisma.PrestamoGaranteCreateOrConnectWithoutGaranteInput | Prisma.PrestamoGaranteCreateOrConnectWithoutGaranteInput[];
    createMany?: Prisma.PrestamoGaranteCreateManyGaranteInputEnvelope;
    connect?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
};
export type PrestamoGaranteUncheckedCreateNestedManyWithoutGaranteInput = {
    create?: Prisma.XOR<Prisma.PrestamoGaranteCreateWithoutGaranteInput, Prisma.PrestamoGaranteUncheckedCreateWithoutGaranteInput> | Prisma.PrestamoGaranteCreateWithoutGaranteInput[] | Prisma.PrestamoGaranteUncheckedCreateWithoutGaranteInput[];
    connectOrCreate?: Prisma.PrestamoGaranteCreateOrConnectWithoutGaranteInput | Prisma.PrestamoGaranteCreateOrConnectWithoutGaranteInput[];
    createMany?: Prisma.PrestamoGaranteCreateManyGaranteInputEnvelope;
    connect?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
};
export type PrestamoGaranteUpdateManyWithoutGaranteNestedInput = {
    create?: Prisma.XOR<Prisma.PrestamoGaranteCreateWithoutGaranteInput, Prisma.PrestamoGaranteUncheckedCreateWithoutGaranteInput> | Prisma.PrestamoGaranteCreateWithoutGaranteInput[] | Prisma.PrestamoGaranteUncheckedCreateWithoutGaranteInput[];
    connectOrCreate?: Prisma.PrestamoGaranteCreateOrConnectWithoutGaranteInput | Prisma.PrestamoGaranteCreateOrConnectWithoutGaranteInput[];
    upsert?: Prisma.PrestamoGaranteUpsertWithWhereUniqueWithoutGaranteInput | Prisma.PrestamoGaranteUpsertWithWhereUniqueWithoutGaranteInput[];
    createMany?: Prisma.PrestamoGaranteCreateManyGaranteInputEnvelope;
    set?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    disconnect?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    delete?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    connect?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    update?: Prisma.PrestamoGaranteUpdateWithWhereUniqueWithoutGaranteInput | Prisma.PrestamoGaranteUpdateWithWhereUniqueWithoutGaranteInput[];
    updateMany?: Prisma.PrestamoGaranteUpdateManyWithWhereWithoutGaranteInput | Prisma.PrestamoGaranteUpdateManyWithWhereWithoutGaranteInput[];
    deleteMany?: Prisma.PrestamoGaranteScalarWhereInput | Prisma.PrestamoGaranteScalarWhereInput[];
};
export type PrestamoGaranteUncheckedUpdateManyWithoutGaranteNestedInput = {
    create?: Prisma.XOR<Prisma.PrestamoGaranteCreateWithoutGaranteInput, Prisma.PrestamoGaranteUncheckedCreateWithoutGaranteInput> | Prisma.PrestamoGaranteCreateWithoutGaranteInput[] | Prisma.PrestamoGaranteUncheckedCreateWithoutGaranteInput[];
    connectOrCreate?: Prisma.PrestamoGaranteCreateOrConnectWithoutGaranteInput | Prisma.PrestamoGaranteCreateOrConnectWithoutGaranteInput[];
    upsert?: Prisma.PrestamoGaranteUpsertWithWhereUniqueWithoutGaranteInput | Prisma.PrestamoGaranteUpsertWithWhereUniqueWithoutGaranteInput[];
    createMany?: Prisma.PrestamoGaranteCreateManyGaranteInputEnvelope;
    set?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    disconnect?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    delete?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    connect?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    update?: Prisma.PrestamoGaranteUpdateWithWhereUniqueWithoutGaranteInput | Prisma.PrestamoGaranteUpdateWithWhereUniqueWithoutGaranteInput[];
    updateMany?: Prisma.PrestamoGaranteUpdateManyWithWhereWithoutGaranteInput | Prisma.PrestamoGaranteUpdateManyWithWhereWithoutGaranteInput[];
    deleteMany?: Prisma.PrestamoGaranteScalarWhereInput | Prisma.PrestamoGaranteScalarWhereInput[];
};
export type PrestamoGaranteCreateNestedManyWithoutPrestamoInput = {
    create?: Prisma.XOR<Prisma.PrestamoGaranteCreateWithoutPrestamoInput, Prisma.PrestamoGaranteUncheckedCreateWithoutPrestamoInput> | Prisma.PrestamoGaranteCreateWithoutPrestamoInput[] | Prisma.PrestamoGaranteUncheckedCreateWithoutPrestamoInput[];
    connectOrCreate?: Prisma.PrestamoGaranteCreateOrConnectWithoutPrestamoInput | Prisma.PrestamoGaranteCreateOrConnectWithoutPrestamoInput[];
    createMany?: Prisma.PrestamoGaranteCreateManyPrestamoInputEnvelope;
    connect?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
};
export type PrestamoGaranteUncheckedCreateNestedManyWithoutPrestamoInput = {
    create?: Prisma.XOR<Prisma.PrestamoGaranteCreateWithoutPrestamoInput, Prisma.PrestamoGaranteUncheckedCreateWithoutPrestamoInput> | Prisma.PrestamoGaranteCreateWithoutPrestamoInput[] | Prisma.PrestamoGaranteUncheckedCreateWithoutPrestamoInput[];
    connectOrCreate?: Prisma.PrestamoGaranteCreateOrConnectWithoutPrestamoInput | Prisma.PrestamoGaranteCreateOrConnectWithoutPrestamoInput[];
    createMany?: Prisma.PrestamoGaranteCreateManyPrestamoInputEnvelope;
    connect?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
};
export type PrestamoGaranteUpdateManyWithoutPrestamoNestedInput = {
    create?: Prisma.XOR<Prisma.PrestamoGaranteCreateWithoutPrestamoInput, Prisma.PrestamoGaranteUncheckedCreateWithoutPrestamoInput> | Prisma.PrestamoGaranteCreateWithoutPrestamoInput[] | Prisma.PrestamoGaranteUncheckedCreateWithoutPrestamoInput[];
    connectOrCreate?: Prisma.PrestamoGaranteCreateOrConnectWithoutPrestamoInput | Prisma.PrestamoGaranteCreateOrConnectWithoutPrestamoInput[];
    upsert?: Prisma.PrestamoGaranteUpsertWithWhereUniqueWithoutPrestamoInput | Prisma.PrestamoGaranteUpsertWithWhereUniqueWithoutPrestamoInput[];
    createMany?: Prisma.PrestamoGaranteCreateManyPrestamoInputEnvelope;
    set?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    disconnect?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    delete?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    connect?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    update?: Prisma.PrestamoGaranteUpdateWithWhereUniqueWithoutPrestamoInput | Prisma.PrestamoGaranteUpdateWithWhereUniqueWithoutPrestamoInput[];
    updateMany?: Prisma.PrestamoGaranteUpdateManyWithWhereWithoutPrestamoInput | Prisma.PrestamoGaranteUpdateManyWithWhereWithoutPrestamoInput[];
    deleteMany?: Prisma.PrestamoGaranteScalarWhereInput | Prisma.PrestamoGaranteScalarWhereInput[];
};
export type PrestamoGaranteUncheckedUpdateManyWithoutPrestamoNestedInput = {
    create?: Prisma.XOR<Prisma.PrestamoGaranteCreateWithoutPrestamoInput, Prisma.PrestamoGaranteUncheckedCreateWithoutPrestamoInput> | Prisma.PrestamoGaranteCreateWithoutPrestamoInput[] | Prisma.PrestamoGaranteUncheckedCreateWithoutPrestamoInput[];
    connectOrCreate?: Prisma.PrestamoGaranteCreateOrConnectWithoutPrestamoInput | Prisma.PrestamoGaranteCreateOrConnectWithoutPrestamoInput[];
    upsert?: Prisma.PrestamoGaranteUpsertWithWhereUniqueWithoutPrestamoInput | Prisma.PrestamoGaranteUpsertWithWhereUniqueWithoutPrestamoInput[];
    createMany?: Prisma.PrestamoGaranteCreateManyPrestamoInputEnvelope;
    set?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    disconnect?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    delete?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    connect?: Prisma.PrestamoGaranteWhereUniqueInput | Prisma.PrestamoGaranteWhereUniqueInput[];
    update?: Prisma.PrestamoGaranteUpdateWithWhereUniqueWithoutPrestamoInput | Prisma.PrestamoGaranteUpdateWithWhereUniqueWithoutPrestamoInput[];
    updateMany?: Prisma.PrestamoGaranteUpdateManyWithWhereWithoutPrestamoInput | Prisma.PrestamoGaranteUpdateManyWithWhereWithoutPrestamoInput[];
    deleteMany?: Prisma.PrestamoGaranteScalarWhereInput | Prisma.PrestamoGaranteScalarWhereInput[];
};
export type PrestamoGaranteCreateWithoutGaranteInput = {
    relacion?: string | null;
    prestamo: Prisma.PrestamoCreateNestedOneWithoutGarantesInput;
};
export type PrestamoGaranteUncheckedCreateWithoutGaranteInput = {
    prestamoId: number;
    relacion?: string | null;
};
export type PrestamoGaranteCreateOrConnectWithoutGaranteInput = {
    where: Prisma.PrestamoGaranteWhereUniqueInput;
    create: Prisma.XOR<Prisma.PrestamoGaranteCreateWithoutGaranteInput, Prisma.PrestamoGaranteUncheckedCreateWithoutGaranteInput>;
};
export type PrestamoGaranteCreateManyGaranteInputEnvelope = {
    data: Prisma.PrestamoGaranteCreateManyGaranteInput | Prisma.PrestamoGaranteCreateManyGaranteInput[];
    skipDuplicates?: boolean;
};
export type PrestamoGaranteUpsertWithWhereUniqueWithoutGaranteInput = {
    where: Prisma.PrestamoGaranteWhereUniqueInput;
    update: Prisma.XOR<Prisma.PrestamoGaranteUpdateWithoutGaranteInput, Prisma.PrestamoGaranteUncheckedUpdateWithoutGaranteInput>;
    create: Prisma.XOR<Prisma.PrestamoGaranteCreateWithoutGaranteInput, Prisma.PrestamoGaranteUncheckedCreateWithoutGaranteInput>;
};
export type PrestamoGaranteUpdateWithWhereUniqueWithoutGaranteInput = {
    where: Prisma.PrestamoGaranteWhereUniqueInput;
    data: Prisma.XOR<Prisma.PrestamoGaranteUpdateWithoutGaranteInput, Prisma.PrestamoGaranteUncheckedUpdateWithoutGaranteInput>;
};
export type PrestamoGaranteUpdateManyWithWhereWithoutGaranteInput = {
    where: Prisma.PrestamoGaranteScalarWhereInput;
    data: Prisma.XOR<Prisma.PrestamoGaranteUpdateManyMutationInput, Prisma.PrestamoGaranteUncheckedUpdateManyWithoutGaranteInput>;
};
export type PrestamoGaranteScalarWhereInput = {
    AND?: Prisma.PrestamoGaranteScalarWhereInput | Prisma.PrestamoGaranteScalarWhereInput[];
    OR?: Prisma.PrestamoGaranteScalarWhereInput[];
    NOT?: Prisma.PrestamoGaranteScalarWhereInput | Prisma.PrestamoGaranteScalarWhereInput[];
    prestamoId?: Prisma.IntFilter<"PrestamoGarante"> | number;
    garanteId?: Prisma.IntFilter<"PrestamoGarante"> | number;
    relacion?: Prisma.StringNullableFilter<"PrestamoGarante"> | string | null;
};
export type PrestamoGaranteCreateWithoutPrestamoInput = {
    relacion?: string | null;
    garante: Prisma.GaranteCreateNestedOneWithoutPrestamosInput;
};
export type PrestamoGaranteUncheckedCreateWithoutPrestamoInput = {
    garanteId: number;
    relacion?: string | null;
};
export type PrestamoGaranteCreateOrConnectWithoutPrestamoInput = {
    where: Prisma.PrestamoGaranteWhereUniqueInput;
    create: Prisma.XOR<Prisma.PrestamoGaranteCreateWithoutPrestamoInput, Prisma.PrestamoGaranteUncheckedCreateWithoutPrestamoInput>;
};
export type PrestamoGaranteCreateManyPrestamoInputEnvelope = {
    data: Prisma.PrestamoGaranteCreateManyPrestamoInput | Prisma.PrestamoGaranteCreateManyPrestamoInput[];
    skipDuplicates?: boolean;
};
export type PrestamoGaranteUpsertWithWhereUniqueWithoutPrestamoInput = {
    where: Prisma.PrestamoGaranteWhereUniqueInput;
    update: Prisma.XOR<Prisma.PrestamoGaranteUpdateWithoutPrestamoInput, Prisma.PrestamoGaranteUncheckedUpdateWithoutPrestamoInput>;
    create: Prisma.XOR<Prisma.PrestamoGaranteCreateWithoutPrestamoInput, Prisma.PrestamoGaranteUncheckedCreateWithoutPrestamoInput>;
};
export type PrestamoGaranteUpdateWithWhereUniqueWithoutPrestamoInput = {
    where: Prisma.PrestamoGaranteWhereUniqueInput;
    data: Prisma.XOR<Prisma.PrestamoGaranteUpdateWithoutPrestamoInput, Prisma.PrestamoGaranteUncheckedUpdateWithoutPrestamoInput>;
};
export type PrestamoGaranteUpdateManyWithWhereWithoutPrestamoInput = {
    where: Prisma.PrestamoGaranteScalarWhereInput;
    data: Prisma.XOR<Prisma.PrestamoGaranteUpdateManyMutationInput, Prisma.PrestamoGaranteUncheckedUpdateManyWithoutPrestamoInput>;
};
export type PrestamoGaranteCreateManyGaranteInput = {
    prestamoId: number;
    relacion?: string | null;
};
export type PrestamoGaranteUpdateWithoutGaranteInput = {
    relacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    prestamo?: Prisma.PrestamoUpdateOneRequiredWithoutGarantesNestedInput;
};
export type PrestamoGaranteUncheckedUpdateWithoutGaranteInput = {
    prestamoId?: Prisma.IntFieldUpdateOperationsInput | number;
    relacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PrestamoGaranteUncheckedUpdateManyWithoutGaranteInput = {
    prestamoId?: Prisma.IntFieldUpdateOperationsInput | number;
    relacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PrestamoGaranteCreateManyPrestamoInput = {
    garanteId: number;
    relacion?: string | null;
};
export type PrestamoGaranteUpdateWithoutPrestamoInput = {
    relacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    garante?: Prisma.GaranteUpdateOneRequiredWithoutPrestamosNestedInput;
};
export type PrestamoGaranteUncheckedUpdateWithoutPrestamoInput = {
    garanteId?: Prisma.IntFieldUpdateOperationsInput | number;
    relacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PrestamoGaranteUncheckedUpdateManyWithoutPrestamoInput = {
    garanteId?: Prisma.IntFieldUpdateOperationsInput | number;
    relacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PrestamoGaranteSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    prestamoId?: boolean;
    garanteId?: boolean;
    relacion?: boolean;
    prestamo?: boolean | Prisma.PrestamoDefaultArgs<ExtArgs>;
    garante?: boolean | Prisma.GaranteDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["prestamoGarante"]>;
export type PrestamoGaranteSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    prestamoId?: boolean;
    garanteId?: boolean;
    relacion?: boolean;
    prestamo?: boolean | Prisma.PrestamoDefaultArgs<ExtArgs>;
    garante?: boolean | Prisma.GaranteDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["prestamoGarante"]>;
export type PrestamoGaranteSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    prestamoId?: boolean;
    garanteId?: boolean;
    relacion?: boolean;
    prestamo?: boolean | Prisma.PrestamoDefaultArgs<ExtArgs>;
    garante?: boolean | Prisma.GaranteDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["prestamoGarante"]>;
export type PrestamoGaranteSelectScalar = {
    prestamoId?: boolean;
    garanteId?: boolean;
    relacion?: boolean;
};
export type PrestamoGaranteOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"prestamoId" | "garanteId" | "relacion", ExtArgs["result"]["prestamoGarante"]>;
export type PrestamoGaranteInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    prestamo?: boolean | Prisma.PrestamoDefaultArgs<ExtArgs>;
    garante?: boolean | Prisma.GaranteDefaultArgs<ExtArgs>;
};
export type PrestamoGaranteIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    prestamo?: boolean | Prisma.PrestamoDefaultArgs<ExtArgs>;
    garante?: boolean | Prisma.GaranteDefaultArgs<ExtArgs>;
};
export type PrestamoGaranteIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    prestamo?: boolean | Prisma.PrestamoDefaultArgs<ExtArgs>;
    garante?: boolean | Prisma.GaranteDefaultArgs<ExtArgs>;
};
export type $PrestamoGarantePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PrestamoGarante";
    objects: {
        prestamo: Prisma.$PrestamoPayload<ExtArgs>;
        garante: Prisma.$GarantePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        prestamoId: number;
        garanteId: number;
        relacion: string | null;
    }, ExtArgs["result"]["prestamoGarante"]>;
    composites: {};
};
export type PrestamoGaranteGetPayload<S extends boolean | null | undefined | PrestamoGaranteDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PrestamoGarantePayload, S>;
export type PrestamoGaranteCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PrestamoGaranteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PrestamoGaranteCountAggregateInputType | true;
};
export interface PrestamoGaranteDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PrestamoGarante'];
        meta: {
            name: 'PrestamoGarante';
        };
    };
    findUnique<T extends PrestamoGaranteFindUniqueArgs>(args: Prisma.SelectSubset<T, PrestamoGaranteFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PrestamoGaranteClient<runtime.Types.Result.GetResult<Prisma.$PrestamoGarantePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PrestamoGaranteFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PrestamoGaranteFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PrestamoGaranteClient<runtime.Types.Result.GetResult<Prisma.$PrestamoGarantePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PrestamoGaranteFindFirstArgs>(args?: Prisma.SelectSubset<T, PrestamoGaranteFindFirstArgs<ExtArgs>>): Prisma.Prisma__PrestamoGaranteClient<runtime.Types.Result.GetResult<Prisma.$PrestamoGarantePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PrestamoGaranteFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PrestamoGaranteFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PrestamoGaranteClient<runtime.Types.Result.GetResult<Prisma.$PrestamoGarantePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PrestamoGaranteFindManyArgs>(args?: Prisma.SelectSubset<T, PrestamoGaranteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PrestamoGarantePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PrestamoGaranteCreateArgs>(args: Prisma.SelectSubset<T, PrestamoGaranteCreateArgs<ExtArgs>>): Prisma.Prisma__PrestamoGaranteClient<runtime.Types.Result.GetResult<Prisma.$PrestamoGarantePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PrestamoGaranteCreateManyArgs>(args?: Prisma.SelectSubset<T, PrestamoGaranteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PrestamoGaranteCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PrestamoGaranteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PrestamoGarantePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PrestamoGaranteDeleteArgs>(args: Prisma.SelectSubset<T, PrestamoGaranteDeleteArgs<ExtArgs>>): Prisma.Prisma__PrestamoGaranteClient<runtime.Types.Result.GetResult<Prisma.$PrestamoGarantePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PrestamoGaranteUpdateArgs>(args: Prisma.SelectSubset<T, PrestamoGaranteUpdateArgs<ExtArgs>>): Prisma.Prisma__PrestamoGaranteClient<runtime.Types.Result.GetResult<Prisma.$PrestamoGarantePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PrestamoGaranteDeleteManyArgs>(args?: Prisma.SelectSubset<T, PrestamoGaranteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PrestamoGaranteUpdateManyArgs>(args: Prisma.SelectSubset<T, PrestamoGaranteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PrestamoGaranteUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PrestamoGaranteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PrestamoGarantePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PrestamoGaranteUpsertArgs>(args: Prisma.SelectSubset<T, PrestamoGaranteUpsertArgs<ExtArgs>>): Prisma.Prisma__PrestamoGaranteClient<runtime.Types.Result.GetResult<Prisma.$PrestamoGarantePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PrestamoGaranteCountArgs>(args?: Prisma.Subset<T, PrestamoGaranteCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PrestamoGaranteCountAggregateOutputType> : number>;
    aggregate<T extends PrestamoGaranteAggregateArgs>(args: Prisma.Subset<T, PrestamoGaranteAggregateArgs>): Prisma.PrismaPromise<GetPrestamoGaranteAggregateType<T>>;
    groupBy<T extends PrestamoGaranteGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PrestamoGaranteGroupByArgs['orderBy'];
    } : {
        orderBy?: PrestamoGaranteGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PrestamoGaranteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPrestamoGaranteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PrestamoGaranteFieldRefs;
}
export interface Prisma__PrestamoGaranteClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    prestamo<T extends Prisma.PrestamoDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PrestamoDefaultArgs<ExtArgs>>): Prisma.Prisma__PrestamoClient<runtime.Types.Result.GetResult<Prisma.$PrestamoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    garante<T extends Prisma.GaranteDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GaranteDefaultArgs<ExtArgs>>): Prisma.Prisma__GaranteClient<runtime.Types.Result.GetResult<Prisma.$GarantePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PrestamoGaranteFieldRefs {
    readonly prestamoId: Prisma.FieldRef<"PrestamoGarante", 'Int'>;
    readonly garanteId: Prisma.FieldRef<"PrestamoGarante", 'Int'>;
    readonly relacion: Prisma.FieldRef<"PrestamoGarante", 'String'>;
}
export type PrestamoGaranteFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PrestamoGaranteSelect<ExtArgs> | null;
    omit?: Prisma.PrestamoGaranteOmit<ExtArgs> | null;
    include?: Prisma.PrestamoGaranteInclude<ExtArgs> | null;
    where: Prisma.PrestamoGaranteWhereUniqueInput;
};
export type PrestamoGaranteFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PrestamoGaranteSelect<ExtArgs> | null;
    omit?: Prisma.PrestamoGaranteOmit<ExtArgs> | null;
    include?: Prisma.PrestamoGaranteInclude<ExtArgs> | null;
    where: Prisma.PrestamoGaranteWhereUniqueInput;
};
export type PrestamoGaranteFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PrestamoGaranteSelect<ExtArgs> | null;
    omit?: Prisma.PrestamoGaranteOmit<ExtArgs> | null;
    include?: Prisma.PrestamoGaranteInclude<ExtArgs> | null;
    where?: Prisma.PrestamoGaranteWhereInput;
    orderBy?: Prisma.PrestamoGaranteOrderByWithRelationInput | Prisma.PrestamoGaranteOrderByWithRelationInput[];
    cursor?: Prisma.PrestamoGaranteWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PrestamoGaranteScalarFieldEnum | Prisma.PrestamoGaranteScalarFieldEnum[];
};
export type PrestamoGaranteFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PrestamoGaranteSelect<ExtArgs> | null;
    omit?: Prisma.PrestamoGaranteOmit<ExtArgs> | null;
    include?: Prisma.PrestamoGaranteInclude<ExtArgs> | null;
    where?: Prisma.PrestamoGaranteWhereInput;
    orderBy?: Prisma.PrestamoGaranteOrderByWithRelationInput | Prisma.PrestamoGaranteOrderByWithRelationInput[];
    cursor?: Prisma.PrestamoGaranteWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PrestamoGaranteScalarFieldEnum | Prisma.PrestamoGaranteScalarFieldEnum[];
};
export type PrestamoGaranteFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PrestamoGaranteSelect<ExtArgs> | null;
    omit?: Prisma.PrestamoGaranteOmit<ExtArgs> | null;
    include?: Prisma.PrestamoGaranteInclude<ExtArgs> | null;
    where?: Prisma.PrestamoGaranteWhereInput;
    orderBy?: Prisma.PrestamoGaranteOrderByWithRelationInput | Prisma.PrestamoGaranteOrderByWithRelationInput[];
    cursor?: Prisma.PrestamoGaranteWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PrestamoGaranteScalarFieldEnum | Prisma.PrestamoGaranteScalarFieldEnum[];
};
export type PrestamoGaranteCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PrestamoGaranteSelect<ExtArgs> | null;
    omit?: Prisma.PrestamoGaranteOmit<ExtArgs> | null;
    include?: Prisma.PrestamoGaranteInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PrestamoGaranteCreateInput, Prisma.PrestamoGaranteUncheckedCreateInput>;
};
export type PrestamoGaranteCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PrestamoGaranteCreateManyInput | Prisma.PrestamoGaranteCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PrestamoGaranteCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PrestamoGaranteSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PrestamoGaranteOmit<ExtArgs> | null;
    data: Prisma.PrestamoGaranteCreateManyInput | Prisma.PrestamoGaranteCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PrestamoGaranteIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PrestamoGaranteUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PrestamoGaranteSelect<ExtArgs> | null;
    omit?: Prisma.PrestamoGaranteOmit<ExtArgs> | null;
    include?: Prisma.PrestamoGaranteInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PrestamoGaranteUpdateInput, Prisma.PrestamoGaranteUncheckedUpdateInput>;
    where: Prisma.PrestamoGaranteWhereUniqueInput;
};
export type PrestamoGaranteUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PrestamoGaranteUpdateManyMutationInput, Prisma.PrestamoGaranteUncheckedUpdateManyInput>;
    where?: Prisma.PrestamoGaranteWhereInput;
    limit?: number;
};
export type PrestamoGaranteUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PrestamoGaranteSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PrestamoGaranteOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PrestamoGaranteUpdateManyMutationInput, Prisma.PrestamoGaranteUncheckedUpdateManyInput>;
    where?: Prisma.PrestamoGaranteWhereInput;
    limit?: number;
    include?: Prisma.PrestamoGaranteIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PrestamoGaranteUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PrestamoGaranteSelect<ExtArgs> | null;
    omit?: Prisma.PrestamoGaranteOmit<ExtArgs> | null;
    include?: Prisma.PrestamoGaranteInclude<ExtArgs> | null;
    where: Prisma.PrestamoGaranteWhereUniqueInput;
    create: Prisma.XOR<Prisma.PrestamoGaranteCreateInput, Prisma.PrestamoGaranteUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PrestamoGaranteUpdateInput, Prisma.PrestamoGaranteUncheckedUpdateInput>;
};
export type PrestamoGaranteDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PrestamoGaranteSelect<ExtArgs> | null;
    omit?: Prisma.PrestamoGaranteOmit<ExtArgs> | null;
    include?: Prisma.PrestamoGaranteInclude<ExtArgs> | null;
    where: Prisma.PrestamoGaranteWhereUniqueInput;
};
export type PrestamoGaranteDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PrestamoGaranteWhereInput;
    limit?: number;
};
export type PrestamoGaranteDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PrestamoGaranteSelect<ExtArgs> | null;
    omit?: Prisma.PrestamoGaranteOmit<ExtArgs> | null;
    include?: Prisma.PrestamoGaranteInclude<ExtArgs> | null;
};
