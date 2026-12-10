import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type RolPermisoModel = runtime.Types.Result.DefaultSelection<Prisma.$RolPermisoPayload>;
export type AggregateRolPermiso = {
    _count: RolPermisoCountAggregateOutputType | null;
    _avg: RolPermisoAvgAggregateOutputType | null;
    _sum: RolPermisoSumAggregateOutputType | null;
    _min: RolPermisoMinAggregateOutputType | null;
    _max: RolPermisoMaxAggregateOutputType | null;
};
export type RolPermisoAvgAggregateOutputType = {
    rolId: number | null;
    permisoId: number | null;
};
export type RolPermisoSumAggregateOutputType = {
    rolId: number | null;
    permisoId: number | null;
};
export type RolPermisoMinAggregateOutputType = {
    rolId: number | null;
    permisoId: number | null;
};
export type RolPermisoMaxAggregateOutputType = {
    rolId: number | null;
    permisoId: number | null;
};
export type RolPermisoCountAggregateOutputType = {
    rolId: number;
    permisoId: number;
    _all: number;
};
export type RolPermisoAvgAggregateInputType = {
    rolId?: true;
    permisoId?: true;
};
export type RolPermisoSumAggregateInputType = {
    rolId?: true;
    permisoId?: true;
};
export type RolPermisoMinAggregateInputType = {
    rolId?: true;
    permisoId?: true;
};
export type RolPermisoMaxAggregateInputType = {
    rolId?: true;
    permisoId?: true;
};
export type RolPermisoCountAggregateInputType = {
    rolId?: true;
    permisoId?: true;
    _all?: true;
};
export type RolPermisoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RolPermisoWhereInput;
    orderBy?: Prisma.RolPermisoOrderByWithRelationInput | Prisma.RolPermisoOrderByWithRelationInput[];
    cursor?: Prisma.RolPermisoWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | RolPermisoCountAggregateInputType;
    _avg?: RolPermisoAvgAggregateInputType;
    _sum?: RolPermisoSumAggregateInputType;
    _min?: RolPermisoMinAggregateInputType;
    _max?: RolPermisoMaxAggregateInputType;
};
export type GetRolPermisoAggregateType<T extends RolPermisoAggregateArgs> = {
    [P in keyof T & keyof AggregateRolPermiso]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRolPermiso[P]> : Prisma.GetScalarType<T[P], AggregateRolPermiso[P]>;
};
export type RolPermisoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RolPermisoWhereInput;
    orderBy?: Prisma.RolPermisoOrderByWithAggregationInput | Prisma.RolPermisoOrderByWithAggregationInput[];
    by: Prisma.RolPermisoScalarFieldEnum[] | Prisma.RolPermisoScalarFieldEnum;
    having?: Prisma.RolPermisoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RolPermisoCountAggregateInputType | true;
    _avg?: RolPermisoAvgAggregateInputType;
    _sum?: RolPermisoSumAggregateInputType;
    _min?: RolPermisoMinAggregateInputType;
    _max?: RolPermisoMaxAggregateInputType;
};
export type RolPermisoGroupByOutputType = {
    rolId: number;
    permisoId: number;
    _count: RolPermisoCountAggregateOutputType | null;
    _avg: RolPermisoAvgAggregateOutputType | null;
    _sum: RolPermisoSumAggregateOutputType | null;
    _min: RolPermisoMinAggregateOutputType | null;
    _max: RolPermisoMaxAggregateOutputType | null;
};
export type GetRolPermisoGroupByPayload<T extends RolPermisoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RolPermisoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RolPermisoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RolPermisoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RolPermisoGroupByOutputType[P]>;
}>>;
export type RolPermisoWhereInput = {
    AND?: Prisma.RolPermisoWhereInput | Prisma.RolPermisoWhereInput[];
    OR?: Prisma.RolPermisoWhereInput[];
    NOT?: Prisma.RolPermisoWhereInput | Prisma.RolPermisoWhereInput[];
    rolId?: Prisma.IntFilter<"RolPermiso"> | number;
    permisoId?: Prisma.IntFilter<"RolPermiso"> | number;
    rol?: Prisma.XOR<Prisma.RolScalarRelationFilter, Prisma.RolWhereInput>;
    permiso?: Prisma.XOR<Prisma.PermisoScalarRelationFilter, Prisma.PermisoWhereInput>;
};
export type RolPermisoOrderByWithRelationInput = {
    rolId?: Prisma.SortOrder;
    permisoId?: Prisma.SortOrder;
    rol?: Prisma.RolOrderByWithRelationInput;
    permiso?: Prisma.PermisoOrderByWithRelationInput;
};
export type RolPermisoWhereUniqueInput = Prisma.AtLeast<{
    rolId_permisoId?: Prisma.RolPermisoRolIdPermisoIdCompoundUniqueInput;
    AND?: Prisma.RolPermisoWhereInput | Prisma.RolPermisoWhereInput[];
    OR?: Prisma.RolPermisoWhereInput[];
    NOT?: Prisma.RolPermisoWhereInput | Prisma.RolPermisoWhereInput[];
    rolId?: Prisma.IntFilter<"RolPermiso"> | number;
    permisoId?: Prisma.IntFilter<"RolPermiso"> | number;
    rol?: Prisma.XOR<Prisma.RolScalarRelationFilter, Prisma.RolWhereInput>;
    permiso?: Prisma.XOR<Prisma.PermisoScalarRelationFilter, Prisma.PermisoWhereInput>;
}, "rolId_permisoId">;
export type RolPermisoOrderByWithAggregationInput = {
    rolId?: Prisma.SortOrder;
    permisoId?: Prisma.SortOrder;
    _count?: Prisma.RolPermisoCountOrderByAggregateInput;
    _avg?: Prisma.RolPermisoAvgOrderByAggregateInput;
    _max?: Prisma.RolPermisoMaxOrderByAggregateInput;
    _min?: Prisma.RolPermisoMinOrderByAggregateInput;
    _sum?: Prisma.RolPermisoSumOrderByAggregateInput;
};
export type RolPermisoScalarWhereWithAggregatesInput = {
    AND?: Prisma.RolPermisoScalarWhereWithAggregatesInput | Prisma.RolPermisoScalarWhereWithAggregatesInput[];
    OR?: Prisma.RolPermisoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RolPermisoScalarWhereWithAggregatesInput | Prisma.RolPermisoScalarWhereWithAggregatesInput[];
    rolId?: Prisma.IntWithAggregatesFilter<"RolPermiso"> | number;
    permisoId?: Prisma.IntWithAggregatesFilter<"RolPermiso"> | number;
};
export type RolPermisoCreateInput = {
    rol: Prisma.RolCreateNestedOneWithoutPermisosInput;
    permiso: Prisma.PermisoCreateNestedOneWithoutRolesInput;
};
export type RolPermisoUncheckedCreateInput = {
    rolId: number;
    permisoId: number;
};
export type RolPermisoUpdateInput = {
    rol?: Prisma.RolUpdateOneRequiredWithoutPermisosNestedInput;
    permiso?: Prisma.PermisoUpdateOneRequiredWithoutRolesNestedInput;
};
export type RolPermisoUncheckedUpdateInput = {
    rolId?: Prisma.IntFieldUpdateOperationsInput | number;
    permisoId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RolPermisoCreateManyInput = {
    rolId: number;
    permisoId: number;
};
export type RolPermisoUpdateManyMutationInput = {};
export type RolPermisoUncheckedUpdateManyInput = {
    rolId?: Prisma.IntFieldUpdateOperationsInput | number;
    permisoId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RolPermisoListRelationFilter = {
    every?: Prisma.RolPermisoWhereInput;
    some?: Prisma.RolPermisoWhereInput;
    none?: Prisma.RolPermisoWhereInput;
};
export type RolPermisoOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RolPermisoRolIdPermisoIdCompoundUniqueInput = {
    rolId: number;
    permisoId: number;
};
export type RolPermisoCountOrderByAggregateInput = {
    rolId?: Prisma.SortOrder;
    permisoId?: Prisma.SortOrder;
};
export type RolPermisoAvgOrderByAggregateInput = {
    rolId?: Prisma.SortOrder;
    permisoId?: Prisma.SortOrder;
};
export type RolPermisoMaxOrderByAggregateInput = {
    rolId?: Prisma.SortOrder;
    permisoId?: Prisma.SortOrder;
};
export type RolPermisoMinOrderByAggregateInput = {
    rolId?: Prisma.SortOrder;
    permisoId?: Prisma.SortOrder;
};
export type RolPermisoSumOrderByAggregateInput = {
    rolId?: Prisma.SortOrder;
    permisoId?: Prisma.SortOrder;
};
export type RolPermisoCreateNestedManyWithoutRolInput = {
    create?: Prisma.XOR<Prisma.RolPermisoCreateWithoutRolInput, Prisma.RolPermisoUncheckedCreateWithoutRolInput> | Prisma.RolPermisoCreateWithoutRolInput[] | Prisma.RolPermisoUncheckedCreateWithoutRolInput[];
    connectOrCreate?: Prisma.RolPermisoCreateOrConnectWithoutRolInput | Prisma.RolPermisoCreateOrConnectWithoutRolInput[];
    createMany?: Prisma.RolPermisoCreateManyRolInputEnvelope;
    connect?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
};
export type RolPermisoUncheckedCreateNestedManyWithoutRolInput = {
    create?: Prisma.XOR<Prisma.RolPermisoCreateWithoutRolInput, Prisma.RolPermisoUncheckedCreateWithoutRolInput> | Prisma.RolPermisoCreateWithoutRolInput[] | Prisma.RolPermisoUncheckedCreateWithoutRolInput[];
    connectOrCreate?: Prisma.RolPermisoCreateOrConnectWithoutRolInput | Prisma.RolPermisoCreateOrConnectWithoutRolInput[];
    createMany?: Prisma.RolPermisoCreateManyRolInputEnvelope;
    connect?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
};
export type RolPermisoUpdateManyWithoutRolNestedInput = {
    create?: Prisma.XOR<Prisma.RolPermisoCreateWithoutRolInput, Prisma.RolPermisoUncheckedCreateWithoutRolInput> | Prisma.RolPermisoCreateWithoutRolInput[] | Prisma.RolPermisoUncheckedCreateWithoutRolInput[];
    connectOrCreate?: Prisma.RolPermisoCreateOrConnectWithoutRolInput | Prisma.RolPermisoCreateOrConnectWithoutRolInput[];
    upsert?: Prisma.RolPermisoUpsertWithWhereUniqueWithoutRolInput | Prisma.RolPermisoUpsertWithWhereUniqueWithoutRolInput[];
    createMany?: Prisma.RolPermisoCreateManyRolInputEnvelope;
    set?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    disconnect?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    delete?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    connect?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    update?: Prisma.RolPermisoUpdateWithWhereUniqueWithoutRolInput | Prisma.RolPermisoUpdateWithWhereUniqueWithoutRolInput[];
    updateMany?: Prisma.RolPermisoUpdateManyWithWhereWithoutRolInput | Prisma.RolPermisoUpdateManyWithWhereWithoutRolInput[];
    deleteMany?: Prisma.RolPermisoScalarWhereInput | Prisma.RolPermisoScalarWhereInput[];
};
export type RolPermisoUncheckedUpdateManyWithoutRolNestedInput = {
    create?: Prisma.XOR<Prisma.RolPermisoCreateWithoutRolInput, Prisma.RolPermisoUncheckedCreateWithoutRolInput> | Prisma.RolPermisoCreateWithoutRolInput[] | Prisma.RolPermisoUncheckedCreateWithoutRolInput[];
    connectOrCreate?: Prisma.RolPermisoCreateOrConnectWithoutRolInput | Prisma.RolPermisoCreateOrConnectWithoutRolInput[];
    upsert?: Prisma.RolPermisoUpsertWithWhereUniqueWithoutRolInput | Prisma.RolPermisoUpsertWithWhereUniqueWithoutRolInput[];
    createMany?: Prisma.RolPermisoCreateManyRolInputEnvelope;
    set?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    disconnect?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    delete?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    connect?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    update?: Prisma.RolPermisoUpdateWithWhereUniqueWithoutRolInput | Prisma.RolPermisoUpdateWithWhereUniqueWithoutRolInput[];
    updateMany?: Prisma.RolPermisoUpdateManyWithWhereWithoutRolInput | Prisma.RolPermisoUpdateManyWithWhereWithoutRolInput[];
    deleteMany?: Prisma.RolPermisoScalarWhereInput | Prisma.RolPermisoScalarWhereInput[];
};
export type RolPermisoCreateNestedManyWithoutPermisoInput = {
    create?: Prisma.XOR<Prisma.RolPermisoCreateWithoutPermisoInput, Prisma.RolPermisoUncheckedCreateWithoutPermisoInput> | Prisma.RolPermisoCreateWithoutPermisoInput[] | Prisma.RolPermisoUncheckedCreateWithoutPermisoInput[];
    connectOrCreate?: Prisma.RolPermisoCreateOrConnectWithoutPermisoInput | Prisma.RolPermisoCreateOrConnectWithoutPermisoInput[];
    createMany?: Prisma.RolPermisoCreateManyPermisoInputEnvelope;
    connect?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
};
export type RolPermisoUncheckedCreateNestedManyWithoutPermisoInput = {
    create?: Prisma.XOR<Prisma.RolPermisoCreateWithoutPermisoInput, Prisma.RolPermisoUncheckedCreateWithoutPermisoInput> | Prisma.RolPermisoCreateWithoutPermisoInput[] | Prisma.RolPermisoUncheckedCreateWithoutPermisoInput[];
    connectOrCreate?: Prisma.RolPermisoCreateOrConnectWithoutPermisoInput | Prisma.RolPermisoCreateOrConnectWithoutPermisoInput[];
    createMany?: Prisma.RolPermisoCreateManyPermisoInputEnvelope;
    connect?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
};
export type RolPermisoUpdateManyWithoutPermisoNestedInput = {
    create?: Prisma.XOR<Prisma.RolPermisoCreateWithoutPermisoInput, Prisma.RolPermisoUncheckedCreateWithoutPermisoInput> | Prisma.RolPermisoCreateWithoutPermisoInput[] | Prisma.RolPermisoUncheckedCreateWithoutPermisoInput[];
    connectOrCreate?: Prisma.RolPermisoCreateOrConnectWithoutPermisoInput | Prisma.RolPermisoCreateOrConnectWithoutPermisoInput[];
    upsert?: Prisma.RolPermisoUpsertWithWhereUniqueWithoutPermisoInput | Prisma.RolPermisoUpsertWithWhereUniqueWithoutPermisoInput[];
    createMany?: Prisma.RolPermisoCreateManyPermisoInputEnvelope;
    set?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    disconnect?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    delete?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    connect?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    update?: Prisma.RolPermisoUpdateWithWhereUniqueWithoutPermisoInput | Prisma.RolPermisoUpdateWithWhereUniqueWithoutPermisoInput[];
    updateMany?: Prisma.RolPermisoUpdateManyWithWhereWithoutPermisoInput | Prisma.RolPermisoUpdateManyWithWhereWithoutPermisoInput[];
    deleteMany?: Prisma.RolPermisoScalarWhereInput | Prisma.RolPermisoScalarWhereInput[];
};
export type RolPermisoUncheckedUpdateManyWithoutPermisoNestedInput = {
    create?: Prisma.XOR<Prisma.RolPermisoCreateWithoutPermisoInput, Prisma.RolPermisoUncheckedCreateWithoutPermisoInput> | Prisma.RolPermisoCreateWithoutPermisoInput[] | Prisma.RolPermisoUncheckedCreateWithoutPermisoInput[];
    connectOrCreate?: Prisma.RolPermisoCreateOrConnectWithoutPermisoInput | Prisma.RolPermisoCreateOrConnectWithoutPermisoInput[];
    upsert?: Prisma.RolPermisoUpsertWithWhereUniqueWithoutPermisoInput | Prisma.RolPermisoUpsertWithWhereUniqueWithoutPermisoInput[];
    createMany?: Prisma.RolPermisoCreateManyPermisoInputEnvelope;
    set?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    disconnect?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    delete?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    connect?: Prisma.RolPermisoWhereUniqueInput | Prisma.RolPermisoWhereUniqueInput[];
    update?: Prisma.RolPermisoUpdateWithWhereUniqueWithoutPermisoInput | Prisma.RolPermisoUpdateWithWhereUniqueWithoutPermisoInput[];
    updateMany?: Prisma.RolPermisoUpdateManyWithWhereWithoutPermisoInput | Prisma.RolPermisoUpdateManyWithWhereWithoutPermisoInput[];
    deleteMany?: Prisma.RolPermisoScalarWhereInput | Prisma.RolPermisoScalarWhereInput[];
};
export type RolPermisoCreateWithoutRolInput = {
    permiso: Prisma.PermisoCreateNestedOneWithoutRolesInput;
};
export type RolPermisoUncheckedCreateWithoutRolInput = {
    permisoId: number;
};
export type RolPermisoCreateOrConnectWithoutRolInput = {
    where: Prisma.RolPermisoWhereUniqueInput;
    create: Prisma.XOR<Prisma.RolPermisoCreateWithoutRolInput, Prisma.RolPermisoUncheckedCreateWithoutRolInput>;
};
export type RolPermisoCreateManyRolInputEnvelope = {
    data: Prisma.RolPermisoCreateManyRolInput | Prisma.RolPermisoCreateManyRolInput[];
    skipDuplicates?: boolean;
};
export type RolPermisoUpsertWithWhereUniqueWithoutRolInput = {
    where: Prisma.RolPermisoWhereUniqueInput;
    update: Prisma.XOR<Prisma.RolPermisoUpdateWithoutRolInput, Prisma.RolPermisoUncheckedUpdateWithoutRolInput>;
    create: Prisma.XOR<Prisma.RolPermisoCreateWithoutRolInput, Prisma.RolPermisoUncheckedCreateWithoutRolInput>;
};
export type RolPermisoUpdateWithWhereUniqueWithoutRolInput = {
    where: Prisma.RolPermisoWhereUniqueInput;
    data: Prisma.XOR<Prisma.RolPermisoUpdateWithoutRolInput, Prisma.RolPermisoUncheckedUpdateWithoutRolInput>;
};
export type RolPermisoUpdateManyWithWhereWithoutRolInput = {
    where: Prisma.RolPermisoScalarWhereInput;
    data: Prisma.XOR<Prisma.RolPermisoUpdateManyMutationInput, Prisma.RolPermisoUncheckedUpdateManyWithoutRolInput>;
};
export type RolPermisoScalarWhereInput = {
    AND?: Prisma.RolPermisoScalarWhereInput | Prisma.RolPermisoScalarWhereInput[];
    OR?: Prisma.RolPermisoScalarWhereInput[];
    NOT?: Prisma.RolPermisoScalarWhereInput | Prisma.RolPermisoScalarWhereInput[];
    rolId?: Prisma.IntFilter<"RolPermiso"> | number;
    permisoId?: Prisma.IntFilter<"RolPermiso"> | number;
};
export type RolPermisoCreateWithoutPermisoInput = {
    rol: Prisma.RolCreateNestedOneWithoutPermisosInput;
};
export type RolPermisoUncheckedCreateWithoutPermisoInput = {
    rolId: number;
};
export type RolPermisoCreateOrConnectWithoutPermisoInput = {
    where: Prisma.RolPermisoWhereUniqueInput;
    create: Prisma.XOR<Prisma.RolPermisoCreateWithoutPermisoInput, Prisma.RolPermisoUncheckedCreateWithoutPermisoInput>;
};
export type RolPermisoCreateManyPermisoInputEnvelope = {
    data: Prisma.RolPermisoCreateManyPermisoInput | Prisma.RolPermisoCreateManyPermisoInput[];
    skipDuplicates?: boolean;
};
export type RolPermisoUpsertWithWhereUniqueWithoutPermisoInput = {
    where: Prisma.RolPermisoWhereUniqueInput;
    update: Prisma.XOR<Prisma.RolPermisoUpdateWithoutPermisoInput, Prisma.RolPermisoUncheckedUpdateWithoutPermisoInput>;
    create: Prisma.XOR<Prisma.RolPermisoCreateWithoutPermisoInput, Prisma.RolPermisoUncheckedCreateWithoutPermisoInput>;
};
export type RolPermisoUpdateWithWhereUniqueWithoutPermisoInput = {
    where: Prisma.RolPermisoWhereUniqueInput;
    data: Prisma.XOR<Prisma.RolPermisoUpdateWithoutPermisoInput, Prisma.RolPermisoUncheckedUpdateWithoutPermisoInput>;
};
export type RolPermisoUpdateManyWithWhereWithoutPermisoInput = {
    where: Prisma.RolPermisoScalarWhereInput;
    data: Prisma.XOR<Prisma.RolPermisoUpdateManyMutationInput, Prisma.RolPermisoUncheckedUpdateManyWithoutPermisoInput>;
};
export type RolPermisoCreateManyRolInput = {
    permisoId: number;
};
export type RolPermisoUpdateWithoutRolInput = {
    permiso?: Prisma.PermisoUpdateOneRequiredWithoutRolesNestedInput;
};
export type RolPermisoUncheckedUpdateWithoutRolInput = {
    permisoId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RolPermisoUncheckedUpdateManyWithoutRolInput = {
    permisoId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RolPermisoCreateManyPermisoInput = {
    rolId: number;
};
export type RolPermisoUpdateWithoutPermisoInput = {
    rol?: Prisma.RolUpdateOneRequiredWithoutPermisosNestedInput;
};
export type RolPermisoUncheckedUpdateWithoutPermisoInput = {
    rolId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RolPermisoUncheckedUpdateManyWithoutPermisoInput = {
    rolId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RolPermisoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    rolId?: boolean;
    permisoId?: boolean;
    rol?: boolean | Prisma.RolDefaultArgs<ExtArgs>;
    permiso?: boolean | Prisma.PermisoDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rolPermiso"]>;
export type RolPermisoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    rolId?: boolean;
    permisoId?: boolean;
    rol?: boolean | Prisma.RolDefaultArgs<ExtArgs>;
    permiso?: boolean | Prisma.PermisoDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rolPermiso"]>;
export type RolPermisoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    rolId?: boolean;
    permisoId?: boolean;
    rol?: boolean | Prisma.RolDefaultArgs<ExtArgs>;
    permiso?: boolean | Prisma.PermisoDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rolPermiso"]>;
export type RolPermisoSelectScalar = {
    rolId?: boolean;
    permisoId?: boolean;
};
export type RolPermisoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"rolId" | "permisoId", ExtArgs["result"]["rolPermiso"]>;
export type RolPermisoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rol?: boolean | Prisma.RolDefaultArgs<ExtArgs>;
    permiso?: boolean | Prisma.PermisoDefaultArgs<ExtArgs>;
};
export type RolPermisoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rol?: boolean | Prisma.RolDefaultArgs<ExtArgs>;
    permiso?: boolean | Prisma.PermisoDefaultArgs<ExtArgs>;
};
export type RolPermisoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rol?: boolean | Prisma.RolDefaultArgs<ExtArgs>;
    permiso?: boolean | Prisma.PermisoDefaultArgs<ExtArgs>;
};
export type $RolPermisoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "RolPermiso";
    objects: {
        rol: Prisma.$RolPayload<ExtArgs>;
        permiso: Prisma.$PermisoPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        rolId: number;
        permisoId: number;
    }, ExtArgs["result"]["rolPermiso"]>;
    composites: {};
};
export type RolPermisoGetPayload<S extends boolean | null | undefined | RolPermisoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RolPermisoPayload, S>;
export type RolPermisoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RolPermisoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RolPermisoCountAggregateInputType | true;
};
export interface RolPermisoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['RolPermiso'];
        meta: {
            name: 'RolPermiso';
        };
    };
    findUnique<T extends RolPermisoFindUniqueArgs>(args: Prisma.SelectSubset<T, RolPermisoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RolPermisoClient<runtime.Types.Result.GetResult<Prisma.$RolPermisoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends RolPermisoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RolPermisoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RolPermisoClient<runtime.Types.Result.GetResult<Prisma.$RolPermisoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends RolPermisoFindFirstArgs>(args?: Prisma.SelectSubset<T, RolPermisoFindFirstArgs<ExtArgs>>): Prisma.Prisma__RolPermisoClient<runtime.Types.Result.GetResult<Prisma.$RolPermisoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends RolPermisoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RolPermisoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RolPermisoClient<runtime.Types.Result.GetResult<Prisma.$RolPermisoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends RolPermisoFindManyArgs>(args?: Prisma.SelectSubset<T, RolPermisoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RolPermisoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends RolPermisoCreateArgs>(args: Prisma.SelectSubset<T, RolPermisoCreateArgs<ExtArgs>>): Prisma.Prisma__RolPermisoClient<runtime.Types.Result.GetResult<Prisma.$RolPermisoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends RolPermisoCreateManyArgs>(args?: Prisma.SelectSubset<T, RolPermisoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends RolPermisoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, RolPermisoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RolPermisoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends RolPermisoDeleteArgs>(args: Prisma.SelectSubset<T, RolPermisoDeleteArgs<ExtArgs>>): Prisma.Prisma__RolPermisoClient<runtime.Types.Result.GetResult<Prisma.$RolPermisoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends RolPermisoUpdateArgs>(args: Prisma.SelectSubset<T, RolPermisoUpdateArgs<ExtArgs>>): Prisma.Prisma__RolPermisoClient<runtime.Types.Result.GetResult<Prisma.$RolPermisoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends RolPermisoDeleteManyArgs>(args?: Prisma.SelectSubset<T, RolPermisoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends RolPermisoUpdateManyArgs>(args: Prisma.SelectSubset<T, RolPermisoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends RolPermisoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, RolPermisoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RolPermisoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends RolPermisoUpsertArgs>(args: Prisma.SelectSubset<T, RolPermisoUpsertArgs<ExtArgs>>): Prisma.Prisma__RolPermisoClient<runtime.Types.Result.GetResult<Prisma.$RolPermisoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends RolPermisoCountArgs>(args?: Prisma.Subset<T, RolPermisoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RolPermisoCountAggregateOutputType> : number>;
    aggregate<T extends RolPermisoAggregateArgs>(args: Prisma.Subset<T, RolPermisoAggregateArgs>): Prisma.PrismaPromise<GetRolPermisoAggregateType<T>>;
    groupBy<T extends RolPermisoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RolPermisoGroupByArgs['orderBy'];
    } : {
        orderBy?: RolPermisoGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RolPermisoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRolPermisoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: RolPermisoFieldRefs;
}
export interface Prisma__RolPermisoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    rol<T extends Prisma.RolDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RolDefaultArgs<ExtArgs>>): Prisma.Prisma__RolClient<runtime.Types.Result.GetResult<Prisma.$RolPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    permiso<T extends Prisma.PermisoDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PermisoDefaultArgs<ExtArgs>>): Prisma.Prisma__PermisoClient<runtime.Types.Result.GetResult<Prisma.$PermisoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface RolPermisoFieldRefs {
    readonly rolId: Prisma.FieldRef<"RolPermiso", 'Int'>;
    readonly permisoId: Prisma.FieldRef<"RolPermiso", 'Int'>;
}
export type RolPermisoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RolPermisoSelect<ExtArgs> | null;
    omit?: Prisma.RolPermisoOmit<ExtArgs> | null;
    include?: Prisma.RolPermisoInclude<ExtArgs> | null;
    where: Prisma.RolPermisoWhereUniqueInput;
};
export type RolPermisoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RolPermisoSelect<ExtArgs> | null;
    omit?: Prisma.RolPermisoOmit<ExtArgs> | null;
    include?: Prisma.RolPermisoInclude<ExtArgs> | null;
    where: Prisma.RolPermisoWhereUniqueInput;
};
export type RolPermisoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RolPermisoSelect<ExtArgs> | null;
    omit?: Prisma.RolPermisoOmit<ExtArgs> | null;
    include?: Prisma.RolPermisoInclude<ExtArgs> | null;
    where?: Prisma.RolPermisoWhereInput;
    orderBy?: Prisma.RolPermisoOrderByWithRelationInput | Prisma.RolPermisoOrderByWithRelationInput[];
    cursor?: Prisma.RolPermisoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RolPermisoScalarFieldEnum | Prisma.RolPermisoScalarFieldEnum[];
};
export type RolPermisoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RolPermisoSelect<ExtArgs> | null;
    omit?: Prisma.RolPermisoOmit<ExtArgs> | null;
    include?: Prisma.RolPermisoInclude<ExtArgs> | null;
    where?: Prisma.RolPermisoWhereInput;
    orderBy?: Prisma.RolPermisoOrderByWithRelationInput | Prisma.RolPermisoOrderByWithRelationInput[];
    cursor?: Prisma.RolPermisoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RolPermisoScalarFieldEnum | Prisma.RolPermisoScalarFieldEnum[];
};
export type RolPermisoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RolPermisoSelect<ExtArgs> | null;
    omit?: Prisma.RolPermisoOmit<ExtArgs> | null;
    include?: Prisma.RolPermisoInclude<ExtArgs> | null;
    where?: Prisma.RolPermisoWhereInput;
    orderBy?: Prisma.RolPermisoOrderByWithRelationInput | Prisma.RolPermisoOrderByWithRelationInput[];
    cursor?: Prisma.RolPermisoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RolPermisoScalarFieldEnum | Prisma.RolPermisoScalarFieldEnum[];
};
export type RolPermisoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RolPermisoSelect<ExtArgs> | null;
    omit?: Prisma.RolPermisoOmit<ExtArgs> | null;
    include?: Prisma.RolPermisoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RolPermisoCreateInput, Prisma.RolPermisoUncheckedCreateInput>;
};
export type RolPermisoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.RolPermisoCreateManyInput | Prisma.RolPermisoCreateManyInput[];
    skipDuplicates?: boolean;
};
export type RolPermisoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RolPermisoSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RolPermisoOmit<ExtArgs> | null;
    data: Prisma.RolPermisoCreateManyInput | Prisma.RolPermisoCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.RolPermisoIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type RolPermisoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RolPermisoSelect<ExtArgs> | null;
    omit?: Prisma.RolPermisoOmit<ExtArgs> | null;
    include?: Prisma.RolPermisoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RolPermisoUpdateInput, Prisma.RolPermisoUncheckedUpdateInput>;
    where: Prisma.RolPermisoWhereUniqueInput;
};
export type RolPermisoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.RolPermisoUpdateManyMutationInput, Prisma.RolPermisoUncheckedUpdateManyInput>;
    where?: Prisma.RolPermisoWhereInput;
    limit?: number;
};
export type RolPermisoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RolPermisoSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RolPermisoOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RolPermisoUpdateManyMutationInput, Prisma.RolPermisoUncheckedUpdateManyInput>;
    where?: Prisma.RolPermisoWhereInput;
    limit?: number;
    include?: Prisma.RolPermisoIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type RolPermisoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RolPermisoSelect<ExtArgs> | null;
    omit?: Prisma.RolPermisoOmit<ExtArgs> | null;
    include?: Prisma.RolPermisoInclude<ExtArgs> | null;
    where: Prisma.RolPermisoWhereUniqueInput;
    create: Prisma.XOR<Prisma.RolPermisoCreateInput, Prisma.RolPermisoUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.RolPermisoUpdateInput, Prisma.RolPermisoUncheckedUpdateInput>;
};
export type RolPermisoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RolPermisoSelect<ExtArgs> | null;
    omit?: Prisma.RolPermisoOmit<ExtArgs> | null;
    include?: Prisma.RolPermisoInclude<ExtArgs> | null;
    where: Prisma.RolPermisoWhereUniqueInput;
};
export type RolPermisoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RolPermisoWhereInput;
    limit?: number;
};
export type RolPermisoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RolPermisoSelect<ExtArgs> | null;
    omit?: Prisma.RolPermisoOmit<ExtArgs> | null;
    include?: Prisma.RolPermisoInclude<ExtArgs> | null;
};
