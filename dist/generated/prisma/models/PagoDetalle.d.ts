import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PagoDetalleModel = runtime.Types.Result.DefaultSelection<Prisma.$PagoDetallePayload>;
export type AggregatePagoDetalle = {
    _count: PagoDetalleCountAggregateOutputType | null;
    _avg: PagoDetalleAvgAggregateOutputType | null;
    _sum: PagoDetalleSumAggregateOutputType | null;
    _min: PagoDetalleMinAggregateOutputType | null;
    _max: PagoDetalleMaxAggregateOutputType | null;
};
export type PagoDetalleAvgAggregateOutputType = {
    id: number | null;
    pagoId: number | null;
    cuotaId: number | null;
    mora: runtime.Decimal | null;
    interes: runtime.Decimal | null;
    costo: runtime.Decimal | null;
    capital: runtime.Decimal | null;
};
export type PagoDetalleSumAggregateOutputType = {
    id: number | null;
    pagoId: number | null;
    cuotaId: number | null;
    mora: runtime.Decimal | null;
    interes: runtime.Decimal | null;
    costo: runtime.Decimal | null;
    capital: runtime.Decimal | null;
};
export type PagoDetalleMinAggregateOutputType = {
    id: number | null;
    pagoId: number | null;
    cuotaId: number | null;
    mora: runtime.Decimal | null;
    interes: runtime.Decimal | null;
    costo: runtime.Decimal | null;
    capital: runtime.Decimal | null;
};
export type PagoDetalleMaxAggregateOutputType = {
    id: number | null;
    pagoId: number | null;
    cuotaId: number | null;
    mora: runtime.Decimal | null;
    interes: runtime.Decimal | null;
    costo: runtime.Decimal | null;
    capital: runtime.Decimal | null;
};
export type PagoDetalleCountAggregateOutputType = {
    id: number;
    pagoId: number;
    cuotaId: number;
    mora: number;
    interes: number;
    costo: number;
    capital: number;
    _all: number;
};
export type PagoDetalleAvgAggregateInputType = {
    id?: true;
    pagoId?: true;
    cuotaId?: true;
    mora?: true;
    interes?: true;
    costo?: true;
    capital?: true;
};
export type PagoDetalleSumAggregateInputType = {
    id?: true;
    pagoId?: true;
    cuotaId?: true;
    mora?: true;
    interes?: true;
    costo?: true;
    capital?: true;
};
export type PagoDetalleMinAggregateInputType = {
    id?: true;
    pagoId?: true;
    cuotaId?: true;
    mora?: true;
    interes?: true;
    costo?: true;
    capital?: true;
};
export type PagoDetalleMaxAggregateInputType = {
    id?: true;
    pagoId?: true;
    cuotaId?: true;
    mora?: true;
    interes?: true;
    costo?: true;
    capital?: true;
};
export type PagoDetalleCountAggregateInputType = {
    id?: true;
    pagoId?: true;
    cuotaId?: true;
    mora?: true;
    interes?: true;
    costo?: true;
    capital?: true;
    _all?: true;
};
export type PagoDetalleAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PagoDetalleWhereInput;
    orderBy?: Prisma.PagoDetalleOrderByWithRelationInput | Prisma.PagoDetalleOrderByWithRelationInput[];
    cursor?: Prisma.PagoDetalleWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PagoDetalleCountAggregateInputType;
    _avg?: PagoDetalleAvgAggregateInputType;
    _sum?: PagoDetalleSumAggregateInputType;
    _min?: PagoDetalleMinAggregateInputType;
    _max?: PagoDetalleMaxAggregateInputType;
};
export type GetPagoDetalleAggregateType<T extends PagoDetalleAggregateArgs> = {
    [P in keyof T & keyof AggregatePagoDetalle]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePagoDetalle[P]> : Prisma.GetScalarType<T[P], AggregatePagoDetalle[P]>;
};
export type PagoDetalleGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PagoDetalleWhereInput;
    orderBy?: Prisma.PagoDetalleOrderByWithAggregationInput | Prisma.PagoDetalleOrderByWithAggregationInput[];
    by: Prisma.PagoDetalleScalarFieldEnum[] | Prisma.PagoDetalleScalarFieldEnum;
    having?: Prisma.PagoDetalleScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PagoDetalleCountAggregateInputType | true;
    _avg?: PagoDetalleAvgAggregateInputType;
    _sum?: PagoDetalleSumAggregateInputType;
    _min?: PagoDetalleMinAggregateInputType;
    _max?: PagoDetalleMaxAggregateInputType;
};
export type PagoDetalleGroupByOutputType = {
    id: number;
    pagoId: number;
    cuotaId: number;
    mora: runtime.Decimal;
    interes: runtime.Decimal;
    costo: runtime.Decimal;
    capital: runtime.Decimal;
    _count: PagoDetalleCountAggregateOutputType | null;
    _avg: PagoDetalleAvgAggregateOutputType | null;
    _sum: PagoDetalleSumAggregateOutputType | null;
    _min: PagoDetalleMinAggregateOutputType | null;
    _max: PagoDetalleMaxAggregateOutputType | null;
};
export type GetPagoDetalleGroupByPayload<T extends PagoDetalleGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PagoDetalleGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PagoDetalleGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PagoDetalleGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PagoDetalleGroupByOutputType[P]>;
}>>;
export type PagoDetalleWhereInput = {
    AND?: Prisma.PagoDetalleWhereInput | Prisma.PagoDetalleWhereInput[];
    OR?: Prisma.PagoDetalleWhereInput[];
    NOT?: Prisma.PagoDetalleWhereInput | Prisma.PagoDetalleWhereInput[];
    id?: Prisma.IntFilter<"PagoDetalle"> | number;
    pagoId?: Prisma.IntFilter<"PagoDetalle"> | number;
    cuotaId?: Prisma.IntFilter<"PagoDetalle"> | number;
    mora?: Prisma.DecimalFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: Prisma.DecimalFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: Prisma.DecimalFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: Prisma.DecimalFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pago?: Prisma.XOR<Prisma.PagoScalarRelationFilter, Prisma.PagoWhereInput>;
    cuota?: Prisma.XOR<Prisma.CuotaScalarRelationFilter, Prisma.CuotaWhereInput>;
};
export type PagoDetalleOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    pagoId?: Prisma.SortOrder;
    cuotaId?: Prisma.SortOrder;
    mora?: Prisma.SortOrder;
    interes?: Prisma.SortOrder;
    costo?: Prisma.SortOrder;
    capital?: Prisma.SortOrder;
    pago?: Prisma.PagoOrderByWithRelationInput;
    cuota?: Prisma.CuotaOrderByWithRelationInput;
};
export type PagoDetalleWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.PagoDetalleWhereInput | Prisma.PagoDetalleWhereInput[];
    OR?: Prisma.PagoDetalleWhereInput[];
    NOT?: Prisma.PagoDetalleWhereInput | Prisma.PagoDetalleWhereInput[];
    pagoId?: Prisma.IntFilter<"PagoDetalle"> | number;
    cuotaId?: Prisma.IntFilter<"PagoDetalle"> | number;
    mora?: Prisma.DecimalFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: Prisma.DecimalFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: Prisma.DecimalFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: Prisma.DecimalFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pago?: Prisma.XOR<Prisma.PagoScalarRelationFilter, Prisma.PagoWhereInput>;
    cuota?: Prisma.XOR<Prisma.CuotaScalarRelationFilter, Prisma.CuotaWhereInput>;
}, "id">;
export type PagoDetalleOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    pagoId?: Prisma.SortOrder;
    cuotaId?: Prisma.SortOrder;
    mora?: Prisma.SortOrder;
    interes?: Prisma.SortOrder;
    costo?: Prisma.SortOrder;
    capital?: Prisma.SortOrder;
    _count?: Prisma.PagoDetalleCountOrderByAggregateInput;
    _avg?: Prisma.PagoDetalleAvgOrderByAggregateInput;
    _max?: Prisma.PagoDetalleMaxOrderByAggregateInput;
    _min?: Prisma.PagoDetalleMinOrderByAggregateInput;
    _sum?: Prisma.PagoDetalleSumOrderByAggregateInput;
};
export type PagoDetalleScalarWhereWithAggregatesInput = {
    AND?: Prisma.PagoDetalleScalarWhereWithAggregatesInput | Prisma.PagoDetalleScalarWhereWithAggregatesInput[];
    OR?: Prisma.PagoDetalleScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PagoDetalleScalarWhereWithAggregatesInput | Prisma.PagoDetalleScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"PagoDetalle"> | number;
    pagoId?: Prisma.IntWithAggregatesFilter<"PagoDetalle"> | number;
    cuotaId?: Prisma.IntWithAggregatesFilter<"PagoDetalle"> | number;
    mora?: Prisma.DecimalWithAggregatesFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: Prisma.DecimalWithAggregatesFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: Prisma.DecimalWithAggregatesFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: Prisma.DecimalWithAggregatesFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleCreateInput = {
    mora?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    pago: Prisma.PagoCreateNestedOneWithoutDetallesInput;
    cuota: Prisma.CuotaCreateNestedOneWithoutDetallesPagoInput;
};
export type PagoDetalleUncheckedCreateInput = {
    id?: number;
    pagoId: number;
    cuotaId: number;
    mora?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleUpdateInput = {
    mora?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pago?: Prisma.PagoUpdateOneRequiredWithoutDetallesNestedInput;
    cuota?: Prisma.CuotaUpdateOneRequiredWithoutDetallesPagoNestedInput;
};
export type PagoDetalleUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    pagoId?: Prisma.IntFieldUpdateOperationsInput | number;
    cuotaId?: Prisma.IntFieldUpdateOperationsInput | number;
    mora?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleCreateManyInput = {
    id?: number;
    pagoId: number;
    cuotaId: number;
    mora?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleUpdateManyMutationInput = {
    mora?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    pagoId?: Prisma.IntFieldUpdateOperationsInput | number;
    cuotaId?: Prisma.IntFieldUpdateOperationsInput | number;
    mora?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleListRelationFilter = {
    every?: Prisma.PagoDetalleWhereInput;
    some?: Prisma.PagoDetalleWhereInput;
    none?: Prisma.PagoDetalleWhereInput;
};
export type PagoDetalleOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PagoDetalleCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    pagoId?: Prisma.SortOrder;
    cuotaId?: Prisma.SortOrder;
    mora?: Prisma.SortOrder;
    interes?: Prisma.SortOrder;
    costo?: Prisma.SortOrder;
    capital?: Prisma.SortOrder;
};
export type PagoDetalleAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    pagoId?: Prisma.SortOrder;
    cuotaId?: Prisma.SortOrder;
    mora?: Prisma.SortOrder;
    interes?: Prisma.SortOrder;
    costo?: Prisma.SortOrder;
    capital?: Prisma.SortOrder;
};
export type PagoDetalleMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    pagoId?: Prisma.SortOrder;
    cuotaId?: Prisma.SortOrder;
    mora?: Prisma.SortOrder;
    interes?: Prisma.SortOrder;
    costo?: Prisma.SortOrder;
    capital?: Prisma.SortOrder;
};
export type PagoDetalleMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    pagoId?: Prisma.SortOrder;
    cuotaId?: Prisma.SortOrder;
    mora?: Prisma.SortOrder;
    interes?: Prisma.SortOrder;
    costo?: Prisma.SortOrder;
    capital?: Prisma.SortOrder;
};
export type PagoDetalleSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    pagoId?: Prisma.SortOrder;
    cuotaId?: Prisma.SortOrder;
    mora?: Prisma.SortOrder;
    interes?: Prisma.SortOrder;
    costo?: Prisma.SortOrder;
    capital?: Prisma.SortOrder;
};
export type PagoDetalleCreateNestedManyWithoutCuotaInput = {
    create?: Prisma.XOR<Prisma.PagoDetalleCreateWithoutCuotaInput, Prisma.PagoDetalleUncheckedCreateWithoutCuotaInput> | Prisma.PagoDetalleCreateWithoutCuotaInput[] | Prisma.PagoDetalleUncheckedCreateWithoutCuotaInput[];
    connectOrCreate?: Prisma.PagoDetalleCreateOrConnectWithoutCuotaInput | Prisma.PagoDetalleCreateOrConnectWithoutCuotaInput[];
    createMany?: Prisma.PagoDetalleCreateManyCuotaInputEnvelope;
    connect?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
};
export type PagoDetalleUncheckedCreateNestedManyWithoutCuotaInput = {
    create?: Prisma.XOR<Prisma.PagoDetalleCreateWithoutCuotaInput, Prisma.PagoDetalleUncheckedCreateWithoutCuotaInput> | Prisma.PagoDetalleCreateWithoutCuotaInput[] | Prisma.PagoDetalleUncheckedCreateWithoutCuotaInput[];
    connectOrCreate?: Prisma.PagoDetalleCreateOrConnectWithoutCuotaInput | Prisma.PagoDetalleCreateOrConnectWithoutCuotaInput[];
    createMany?: Prisma.PagoDetalleCreateManyCuotaInputEnvelope;
    connect?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
};
export type PagoDetalleUpdateManyWithoutCuotaNestedInput = {
    create?: Prisma.XOR<Prisma.PagoDetalleCreateWithoutCuotaInput, Prisma.PagoDetalleUncheckedCreateWithoutCuotaInput> | Prisma.PagoDetalleCreateWithoutCuotaInput[] | Prisma.PagoDetalleUncheckedCreateWithoutCuotaInput[];
    connectOrCreate?: Prisma.PagoDetalleCreateOrConnectWithoutCuotaInput | Prisma.PagoDetalleCreateOrConnectWithoutCuotaInput[];
    upsert?: Prisma.PagoDetalleUpsertWithWhereUniqueWithoutCuotaInput | Prisma.PagoDetalleUpsertWithWhereUniqueWithoutCuotaInput[];
    createMany?: Prisma.PagoDetalleCreateManyCuotaInputEnvelope;
    set?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    disconnect?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    delete?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    connect?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    update?: Prisma.PagoDetalleUpdateWithWhereUniqueWithoutCuotaInput | Prisma.PagoDetalleUpdateWithWhereUniqueWithoutCuotaInput[];
    updateMany?: Prisma.PagoDetalleUpdateManyWithWhereWithoutCuotaInput | Prisma.PagoDetalleUpdateManyWithWhereWithoutCuotaInput[];
    deleteMany?: Prisma.PagoDetalleScalarWhereInput | Prisma.PagoDetalleScalarWhereInput[];
};
export type PagoDetalleUncheckedUpdateManyWithoutCuotaNestedInput = {
    create?: Prisma.XOR<Prisma.PagoDetalleCreateWithoutCuotaInput, Prisma.PagoDetalleUncheckedCreateWithoutCuotaInput> | Prisma.PagoDetalleCreateWithoutCuotaInput[] | Prisma.PagoDetalleUncheckedCreateWithoutCuotaInput[];
    connectOrCreate?: Prisma.PagoDetalleCreateOrConnectWithoutCuotaInput | Prisma.PagoDetalleCreateOrConnectWithoutCuotaInput[];
    upsert?: Prisma.PagoDetalleUpsertWithWhereUniqueWithoutCuotaInput | Prisma.PagoDetalleUpsertWithWhereUniqueWithoutCuotaInput[];
    createMany?: Prisma.PagoDetalleCreateManyCuotaInputEnvelope;
    set?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    disconnect?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    delete?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    connect?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    update?: Prisma.PagoDetalleUpdateWithWhereUniqueWithoutCuotaInput | Prisma.PagoDetalleUpdateWithWhereUniqueWithoutCuotaInput[];
    updateMany?: Prisma.PagoDetalleUpdateManyWithWhereWithoutCuotaInput | Prisma.PagoDetalleUpdateManyWithWhereWithoutCuotaInput[];
    deleteMany?: Prisma.PagoDetalleScalarWhereInput | Prisma.PagoDetalleScalarWhereInput[];
};
export type PagoDetalleCreateNestedManyWithoutPagoInput = {
    create?: Prisma.XOR<Prisma.PagoDetalleCreateWithoutPagoInput, Prisma.PagoDetalleUncheckedCreateWithoutPagoInput> | Prisma.PagoDetalleCreateWithoutPagoInput[] | Prisma.PagoDetalleUncheckedCreateWithoutPagoInput[];
    connectOrCreate?: Prisma.PagoDetalleCreateOrConnectWithoutPagoInput | Prisma.PagoDetalleCreateOrConnectWithoutPagoInput[];
    createMany?: Prisma.PagoDetalleCreateManyPagoInputEnvelope;
    connect?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
};
export type PagoDetalleUncheckedCreateNestedManyWithoutPagoInput = {
    create?: Prisma.XOR<Prisma.PagoDetalleCreateWithoutPagoInput, Prisma.PagoDetalleUncheckedCreateWithoutPagoInput> | Prisma.PagoDetalleCreateWithoutPagoInput[] | Prisma.PagoDetalleUncheckedCreateWithoutPagoInput[];
    connectOrCreate?: Prisma.PagoDetalleCreateOrConnectWithoutPagoInput | Prisma.PagoDetalleCreateOrConnectWithoutPagoInput[];
    createMany?: Prisma.PagoDetalleCreateManyPagoInputEnvelope;
    connect?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
};
export type PagoDetalleUpdateManyWithoutPagoNestedInput = {
    create?: Prisma.XOR<Prisma.PagoDetalleCreateWithoutPagoInput, Prisma.PagoDetalleUncheckedCreateWithoutPagoInput> | Prisma.PagoDetalleCreateWithoutPagoInput[] | Prisma.PagoDetalleUncheckedCreateWithoutPagoInput[];
    connectOrCreate?: Prisma.PagoDetalleCreateOrConnectWithoutPagoInput | Prisma.PagoDetalleCreateOrConnectWithoutPagoInput[];
    upsert?: Prisma.PagoDetalleUpsertWithWhereUniqueWithoutPagoInput | Prisma.PagoDetalleUpsertWithWhereUniqueWithoutPagoInput[];
    createMany?: Prisma.PagoDetalleCreateManyPagoInputEnvelope;
    set?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    disconnect?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    delete?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    connect?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    update?: Prisma.PagoDetalleUpdateWithWhereUniqueWithoutPagoInput | Prisma.PagoDetalleUpdateWithWhereUniqueWithoutPagoInput[];
    updateMany?: Prisma.PagoDetalleUpdateManyWithWhereWithoutPagoInput | Prisma.PagoDetalleUpdateManyWithWhereWithoutPagoInput[];
    deleteMany?: Prisma.PagoDetalleScalarWhereInput | Prisma.PagoDetalleScalarWhereInput[];
};
export type PagoDetalleUncheckedUpdateManyWithoutPagoNestedInput = {
    create?: Prisma.XOR<Prisma.PagoDetalleCreateWithoutPagoInput, Prisma.PagoDetalleUncheckedCreateWithoutPagoInput> | Prisma.PagoDetalleCreateWithoutPagoInput[] | Prisma.PagoDetalleUncheckedCreateWithoutPagoInput[];
    connectOrCreate?: Prisma.PagoDetalleCreateOrConnectWithoutPagoInput | Prisma.PagoDetalleCreateOrConnectWithoutPagoInput[];
    upsert?: Prisma.PagoDetalleUpsertWithWhereUniqueWithoutPagoInput | Prisma.PagoDetalleUpsertWithWhereUniqueWithoutPagoInput[];
    createMany?: Prisma.PagoDetalleCreateManyPagoInputEnvelope;
    set?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    disconnect?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    delete?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    connect?: Prisma.PagoDetalleWhereUniqueInput | Prisma.PagoDetalleWhereUniqueInput[];
    update?: Prisma.PagoDetalleUpdateWithWhereUniqueWithoutPagoInput | Prisma.PagoDetalleUpdateWithWhereUniqueWithoutPagoInput[];
    updateMany?: Prisma.PagoDetalleUpdateManyWithWhereWithoutPagoInput | Prisma.PagoDetalleUpdateManyWithWhereWithoutPagoInput[];
    deleteMany?: Prisma.PagoDetalleScalarWhereInput | Prisma.PagoDetalleScalarWhereInput[];
};
export type PagoDetalleCreateWithoutCuotaInput = {
    mora?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    pago: Prisma.PagoCreateNestedOneWithoutDetallesInput;
};
export type PagoDetalleUncheckedCreateWithoutCuotaInput = {
    id?: number;
    pagoId: number;
    mora?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleCreateOrConnectWithoutCuotaInput = {
    where: Prisma.PagoDetalleWhereUniqueInput;
    create: Prisma.XOR<Prisma.PagoDetalleCreateWithoutCuotaInput, Prisma.PagoDetalleUncheckedCreateWithoutCuotaInput>;
};
export type PagoDetalleCreateManyCuotaInputEnvelope = {
    data: Prisma.PagoDetalleCreateManyCuotaInput | Prisma.PagoDetalleCreateManyCuotaInput[];
    skipDuplicates?: boolean;
};
export type PagoDetalleUpsertWithWhereUniqueWithoutCuotaInput = {
    where: Prisma.PagoDetalleWhereUniqueInput;
    update: Prisma.XOR<Prisma.PagoDetalleUpdateWithoutCuotaInput, Prisma.PagoDetalleUncheckedUpdateWithoutCuotaInput>;
    create: Prisma.XOR<Prisma.PagoDetalleCreateWithoutCuotaInput, Prisma.PagoDetalleUncheckedCreateWithoutCuotaInput>;
};
export type PagoDetalleUpdateWithWhereUniqueWithoutCuotaInput = {
    where: Prisma.PagoDetalleWhereUniqueInput;
    data: Prisma.XOR<Prisma.PagoDetalleUpdateWithoutCuotaInput, Prisma.PagoDetalleUncheckedUpdateWithoutCuotaInput>;
};
export type PagoDetalleUpdateManyWithWhereWithoutCuotaInput = {
    where: Prisma.PagoDetalleScalarWhereInput;
    data: Prisma.XOR<Prisma.PagoDetalleUpdateManyMutationInput, Prisma.PagoDetalleUncheckedUpdateManyWithoutCuotaInput>;
};
export type PagoDetalleScalarWhereInput = {
    AND?: Prisma.PagoDetalleScalarWhereInput | Prisma.PagoDetalleScalarWhereInput[];
    OR?: Prisma.PagoDetalleScalarWhereInput[];
    NOT?: Prisma.PagoDetalleScalarWhereInput | Prisma.PagoDetalleScalarWhereInput[];
    id?: Prisma.IntFilter<"PagoDetalle"> | number;
    pagoId?: Prisma.IntFilter<"PagoDetalle"> | number;
    cuotaId?: Prisma.IntFilter<"PagoDetalle"> | number;
    mora?: Prisma.DecimalFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: Prisma.DecimalFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: Prisma.DecimalFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: Prisma.DecimalFilter<"PagoDetalle"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleCreateWithoutPagoInput = {
    mora?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    cuota: Prisma.CuotaCreateNestedOneWithoutDetallesPagoInput;
};
export type PagoDetalleUncheckedCreateWithoutPagoInput = {
    id?: number;
    cuotaId: number;
    mora?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleCreateOrConnectWithoutPagoInput = {
    where: Prisma.PagoDetalleWhereUniqueInput;
    create: Prisma.XOR<Prisma.PagoDetalleCreateWithoutPagoInput, Prisma.PagoDetalleUncheckedCreateWithoutPagoInput>;
};
export type PagoDetalleCreateManyPagoInputEnvelope = {
    data: Prisma.PagoDetalleCreateManyPagoInput | Prisma.PagoDetalleCreateManyPagoInput[];
    skipDuplicates?: boolean;
};
export type PagoDetalleUpsertWithWhereUniqueWithoutPagoInput = {
    where: Prisma.PagoDetalleWhereUniqueInput;
    update: Prisma.XOR<Prisma.PagoDetalleUpdateWithoutPagoInput, Prisma.PagoDetalleUncheckedUpdateWithoutPagoInput>;
    create: Prisma.XOR<Prisma.PagoDetalleCreateWithoutPagoInput, Prisma.PagoDetalleUncheckedCreateWithoutPagoInput>;
};
export type PagoDetalleUpdateWithWhereUniqueWithoutPagoInput = {
    where: Prisma.PagoDetalleWhereUniqueInput;
    data: Prisma.XOR<Prisma.PagoDetalleUpdateWithoutPagoInput, Prisma.PagoDetalleUncheckedUpdateWithoutPagoInput>;
};
export type PagoDetalleUpdateManyWithWhereWithoutPagoInput = {
    where: Prisma.PagoDetalleScalarWhereInput;
    data: Prisma.XOR<Prisma.PagoDetalleUpdateManyMutationInput, Prisma.PagoDetalleUncheckedUpdateManyWithoutPagoInput>;
};
export type PagoDetalleCreateManyCuotaInput = {
    id?: number;
    pagoId: number;
    mora?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleUpdateWithoutCuotaInput = {
    mora?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pago?: Prisma.PagoUpdateOneRequiredWithoutDetallesNestedInput;
};
export type PagoDetalleUncheckedUpdateWithoutCuotaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    pagoId?: Prisma.IntFieldUpdateOperationsInput | number;
    mora?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleUncheckedUpdateManyWithoutCuotaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    pagoId?: Prisma.IntFieldUpdateOperationsInput | number;
    mora?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleCreateManyPagoInput = {
    id?: number;
    cuotaId: number;
    mora?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleUpdateWithoutPagoInput = {
    mora?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    cuota?: Prisma.CuotaUpdateOneRequiredWithoutDetallesPagoNestedInput;
};
export type PagoDetalleUncheckedUpdateWithoutPagoInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    cuotaId?: Prisma.IntFieldUpdateOperationsInput | number;
    mora?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleUncheckedUpdateManyWithoutPagoInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    cuotaId?: Prisma.IntFieldUpdateOperationsInput | number;
    mora?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    interes?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costo?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capital?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PagoDetalleSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    pagoId?: boolean;
    cuotaId?: boolean;
    mora?: boolean;
    interes?: boolean;
    costo?: boolean;
    capital?: boolean;
    pago?: boolean | Prisma.PagoDefaultArgs<ExtArgs>;
    cuota?: boolean | Prisma.CuotaDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pagoDetalle"]>;
export type PagoDetalleSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    pagoId?: boolean;
    cuotaId?: boolean;
    mora?: boolean;
    interes?: boolean;
    costo?: boolean;
    capital?: boolean;
    pago?: boolean | Prisma.PagoDefaultArgs<ExtArgs>;
    cuota?: boolean | Prisma.CuotaDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pagoDetalle"]>;
export type PagoDetalleSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    pagoId?: boolean;
    cuotaId?: boolean;
    mora?: boolean;
    interes?: boolean;
    costo?: boolean;
    capital?: boolean;
    pago?: boolean | Prisma.PagoDefaultArgs<ExtArgs>;
    cuota?: boolean | Prisma.CuotaDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pagoDetalle"]>;
export type PagoDetalleSelectScalar = {
    id?: boolean;
    pagoId?: boolean;
    cuotaId?: boolean;
    mora?: boolean;
    interes?: boolean;
    costo?: boolean;
    capital?: boolean;
};
export type PagoDetalleOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "pagoId" | "cuotaId" | "mora" | "interes" | "costo" | "capital", ExtArgs["result"]["pagoDetalle"]>;
export type PagoDetalleInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pago?: boolean | Prisma.PagoDefaultArgs<ExtArgs>;
    cuota?: boolean | Prisma.CuotaDefaultArgs<ExtArgs>;
};
export type PagoDetalleIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pago?: boolean | Prisma.PagoDefaultArgs<ExtArgs>;
    cuota?: boolean | Prisma.CuotaDefaultArgs<ExtArgs>;
};
export type PagoDetalleIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pago?: boolean | Prisma.PagoDefaultArgs<ExtArgs>;
    cuota?: boolean | Prisma.CuotaDefaultArgs<ExtArgs>;
};
export type $PagoDetallePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PagoDetalle";
    objects: {
        pago: Prisma.$PagoPayload<ExtArgs>;
        cuota: Prisma.$CuotaPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        pagoId: number;
        cuotaId: number;
        mora: runtime.Decimal;
        interes: runtime.Decimal;
        costo: runtime.Decimal;
        capital: runtime.Decimal;
    }, ExtArgs["result"]["pagoDetalle"]>;
    composites: {};
};
export type PagoDetalleGetPayload<S extends boolean | null | undefined | PagoDetalleDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PagoDetallePayload, S>;
export type PagoDetalleCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PagoDetalleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PagoDetalleCountAggregateInputType | true;
};
export interface PagoDetalleDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PagoDetalle'];
        meta: {
            name: 'PagoDetalle';
        };
    };
    findUnique<T extends PagoDetalleFindUniqueArgs>(args: Prisma.SelectSubset<T, PagoDetalleFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PagoDetalleClient<runtime.Types.Result.GetResult<Prisma.$PagoDetallePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PagoDetalleFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PagoDetalleFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PagoDetalleClient<runtime.Types.Result.GetResult<Prisma.$PagoDetallePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PagoDetalleFindFirstArgs>(args?: Prisma.SelectSubset<T, PagoDetalleFindFirstArgs<ExtArgs>>): Prisma.Prisma__PagoDetalleClient<runtime.Types.Result.GetResult<Prisma.$PagoDetallePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PagoDetalleFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PagoDetalleFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PagoDetalleClient<runtime.Types.Result.GetResult<Prisma.$PagoDetallePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PagoDetalleFindManyArgs>(args?: Prisma.SelectSubset<T, PagoDetalleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PagoDetallePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PagoDetalleCreateArgs>(args: Prisma.SelectSubset<T, PagoDetalleCreateArgs<ExtArgs>>): Prisma.Prisma__PagoDetalleClient<runtime.Types.Result.GetResult<Prisma.$PagoDetallePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PagoDetalleCreateManyArgs>(args?: Prisma.SelectSubset<T, PagoDetalleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PagoDetalleCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PagoDetalleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PagoDetallePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PagoDetalleDeleteArgs>(args: Prisma.SelectSubset<T, PagoDetalleDeleteArgs<ExtArgs>>): Prisma.Prisma__PagoDetalleClient<runtime.Types.Result.GetResult<Prisma.$PagoDetallePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PagoDetalleUpdateArgs>(args: Prisma.SelectSubset<T, PagoDetalleUpdateArgs<ExtArgs>>): Prisma.Prisma__PagoDetalleClient<runtime.Types.Result.GetResult<Prisma.$PagoDetallePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PagoDetalleDeleteManyArgs>(args?: Prisma.SelectSubset<T, PagoDetalleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PagoDetalleUpdateManyArgs>(args: Prisma.SelectSubset<T, PagoDetalleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PagoDetalleUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PagoDetalleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PagoDetallePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PagoDetalleUpsertArgs>(args: Prisma.SelectSubset<T, PagoDetalleUpsertArgs<ExtArgs>>): Prisma.Prisma__PagoDetalleClient<runtime.Types.Result.GetResult<Prisma.$PagoDetallePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PagoDetalleCountArgs>(args?: Prisma.Subset<T, PagoDetalleCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PagoDetalleCountAggregateOutputType> : number>;
    aggregate<T extends PagoDetalleAggregateArgs>(args: Prisma.Subset<T, PagoDetalleAggregateArgs>): Prisma.PrismaPromise<GetPagoDetalleAggregateType<T>>;
    groupBy<T extends PagoDetalleGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PagoDetalleGroupByArgs['orderBy'];
    } : {
        orderBy?: PagoDetalleGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PagoDetalleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPagoDetalleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PagoDetalleFieldRefs;
}
export interface Prisma__PagoDetalleClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    pago<T extends Prisma.PagoDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PagoDefaultArgs<ExtArgs>>): Prisma.Prisma__PagoClient<runtime.Types.Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    cuota<T extends Prisma.CuotaDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CuotaDefaultArgs<ExtArgs>>): Prisma.Prisma__CuotaClient<runtime.Types.Result.GetResult<Prisma.$CuotaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PagoDetalleFieldRefs {
    readonly id: Prisma.FieldRef<"PagoDetalle", 'Int'>;
    readonly pagoId: Prisma.FieldRef<"PagoDetalle", 'Int'>;
    readonly cuotaId: Prisma.FieldRef<"PagoDetalle", 'Int'>;
    readonly mora: Prisma.FieldRef<"PagoDetalle", 'Decimal'>;
    readonly interes: Prisma.FieldRef<"PagoDetalle", 'Decimal'>;
    readonly costo: Prisma.FieldRef<"PagoDetalle", 'Decimal'>;
    readonly capital: Prisma.FieldRef<"PagoDetalle", 'Decimal'>;
}
export type PagoDetalleFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoDetalleSelect<ExtArgs> | null;
    omit?: Prisma.PagoDetalleOmit<ExtArgs> | null;
    include?: Prisma.PagoDetalleInclude<ExtArgs> | null;
    where: Prisma.PagoDetalleWhereUniqueInput;
};
export type PagoDetalleFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoDetalleSelect<ExtArgs> | null;
    omit?: Prisma.PagoDetalleOmit<ExtArgs> | null;
    include?: Prisma.PagoDetalleInclude<ExtArgs> | null;
    where: Prisma.PagoDetalleWhereUniqueInput;
};
export type PagoDetalleFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoDetalleSelect<ExtArgs> | null;
    omit?: Prisma.PagoDetalleOmit<ExtArgs> | null;
    include?: Prisma.PagoDetalleInclude<ExtArgs> | null;
    where?: Prisma.PagoDetalleWhereInput;
    orderBy?: Prisma.PagoDetalleOrderByWithRelationInput | Prisma.PagoDetalleOrderByWithRelationInput[];
    cursor?: Prisma.PagoDetalleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PagoDetalleScalarFieldEnum | Prisma.PagoDetalleScalarFieldEnum[];
};
export type PagoDetalleFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoDetalleSelect<ExtArgs> | null;
    omit?: Prisma.PagoDetalleOmit<ExtArgs> | null;
    include?: Prisma.PagoDetalleInclude<ExtArgs> | null;
    where?: Prisma.PagoDetalleWhereInput;
    orderBy?: Prisma.PagoDetalleOrderByWithRelationInput | Prisma.PagoDetalleOrderByWithRelationInput[];
    cursor?: Prisma.PagoDetalleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PagoDetalleScalarFieldEnum | Prisma.PagoDetalleScalarFieldEnum[];
};
export type PagoDetalleFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoDetalleSelect<ExtArgs> | null;
    omit?: Prisma.PagoDetalleOmit<ExtArgs> | null;
    include?: Prisma.PagoDetalleInclude<ExtArgs> | null;
    where?: Prisma.PagoDetalleWhereInput;
    orderBy?: Prisma.PagoDetalleOrderByWithRelationInput | Prisma.PagoDetalleOrderByWithRelationInput[];
    cursor?: Prisma.PagoDetalleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PagoDetalleScalarFieldEnum | Prisma.PagoDetalleScalarFieldEnum[];
};
export type PagoDetalleCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoDetalleSelect<ExtArgs> | null;
    omit?: Prisma.PagoDetalleOmit<ExtArgs> | null;
    include?: Prisma.PagoDetalleInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PagoDetalleCreateInput, Prisma.PagoDetalleUncheckedCreateInput>;
};
export type PagoDetalleCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PagoDetalleCreateManyInput | Prisma.PagoDetalleCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PagoDetalleCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoDetalleSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PagoDetalleOmit<ExtArgs> | null;
    data: Prisma.PagoDetalleCreateManyInput | Prisma.PagoDetalleCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PagoDetalleIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PagoDetalleUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoDetalleSelect<ExtArgs> | null;
    omit?: Prisma.PagoDetalleOmit<ExtArgs> | null;
    include?: Prisma.PagoDetalleInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PagoDetalleUpdateInput, Prisma.PagoDetalleUncheckedUpdateInput>;
    where: Prisma.PagoDetalleWhereUniqueInput;
};
export type PagoDetalleUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PagoDetalleUpdateManyMutationInput, Prisma.PagoDetalleUncheckedUpdateManyInput>;
    where?: Prisma.PagoDetalleWhereInput;
    limit?: number;
};
export type PagoDetalleUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoDetalleSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PagoDetalleOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PagoDetalleUpdateManyMutationInput, Prisma.PagoDetalleUncheckedUpdateManyInput>;
    where?: Prisma.PagoDetalleWhereInput;
    limit?: number;
    include?: Prisma.PagoDetalleIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PagoDetalleUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoDetalleSelect<ExtArgs> | null;
    omit?: Prisma.PagoDetalleOmit<ExtArgs> | null;
    include?: Prisma.PagoDetalleInclude<ExtArgs> | null;
    where: Prisma.PagoDetalleWhereUniqueInput;
    create: Prisma.XOR<Prisma.PagoDetalleCreateInput, Prisma.PagoDetalleUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PagoDetalleUpdateInput, Prisma.PagoDetalleUncheckedUpdateInput>;
};
export type PagoDetalleDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoDetalleSelect<ExtArgs> | null;
    omit?: Prisma.PagoDetalleOmit<ExtArgs> | null;
    include?: Prisma.PagoDetalleInclude<ExtArgs> | null;
    where: Prisma.PagoDetalleWhereUniqueInput;
};
export type PagoDetalleDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PagoDetalleWhereInput;
    limit?: number;
};
export type PagoDetalleDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoDetalleSelect<ExtArgs> | null;
    omit?: Prisma.PagoDetalleOmit<ExtArgs> | null;
    include?: Prisma.PagoDetalleInclude<ExtArgs> | null;
};
