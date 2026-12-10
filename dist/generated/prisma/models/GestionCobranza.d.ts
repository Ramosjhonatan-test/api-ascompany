import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type GestionCobranzaModel = runtime.Types.Result.DefaultSelection<Prisma.$GestionCobranzaPayload>;
export type AggregateGestionCobranza = {
    _count: GestionCobranzaCountAggregateOutputType | null;
    _avg: GestionCobranzaAvgAggregateOutputType | null;
    _sum: GestionCobranzaSumAggregateOutputType | null;
    _min: GestionCobranzaMinAggregateOutputType | null;
    _max: GestionCobranzaMaxAggregateOutputType | null;
};
export type GestionCobranzaAvgAggregateOutputType = {
    id: number | null;
    prestamoId: number | null;
    cuotaId: number | null;
    usuarioId: number | null;
    montoCompromiso: runtime.Decimal | null;
};
export type GestionCobranzaSumAggregateOutputType = {
    id: number | null;
    prestamoId: number | null;
    cuotaId: number | null;
    usuarioId: number | null;
    montoCompromiso: runtime.Decimal | null;
};
export type GestionCobranzaMinAggregateOutputType = {
    id: number | null;
    prestamoId: number | null;
    cuotaId: number | null;
    usuarioId: number | null;
    fecha: Date | null;
    tipo: $Enums.TipoGestion | null;
    resultado: $Enums.ResultadoGestion | null;
    fechaCompromiso: Date | null;
    montoCompromiso: runtime.Decimal | null;
    observaciones: string | null;
};
export type GestionCobranzaMaxAggregateOutputType = {
    id: number | null;
    prestamoId: number | null;
    cuotaId: number | null;
    usuarioId: number | null;
    fecha: Date | null;
    tipo: $Enums.TipoGestion | null;
    resultado: $Enums.ResultadoGestion | null;
    fechaCompromiso: Date | null;
    montoCompromiso: runtime.Decimal | null;
    observaciones: string | null;
};
export type GestionCobranzaCountAggregateOutputType = {
    id: number;
    prestamoId: number;
    cuotaId: number;
    usuarioId: number;
    fecha: number;
    tipo: number;
    resultado: number;
    fechaCompromiso: number;
    montoCompromiso: number;
    observaciones: number;
    _all: number;
};
export type GestionCobranzaAvgAggregateInputType = {
    id?: true;
    prestamoId?: true;
    cuotaId?: true;
    usuarioId?: true;
    montoCompromiso?: true;
};
export type GestionCobranzaSumAggregateInputType = {
    id?: true;
    prestamoId?: true;
    cuotaId?: true;
    usuarioId?: true;
    montoCompromiso?: true;
};
export type GestionCobranzaMinAggregateInputType = {
    id?: true;
    prestamoId?: true;
    cuotaId?: true;
    usuarioId?: true;
    fecha?: true;
    tipo?: true;
    resultado?: true;
    fechaCompromiso?: true;
    montoCompromiso?: true;
    observaciones?: true;
};
export type GestionCobranzaMaxAggregateInputType = {
    id?: true;
    prestamoId?: true;
    cuotaId?: true;
    usuarioId?: true;
    fecha?: true;
    tipo?: true;
    resultado?: true;
    fechaCompromiso?: true;
    montoCompromiso?: true;
    observaciones?: true;
};
export type GestionCobranzaCountAggregateInputType = {
    id?: true;
    prestamoId?: true;
    cuotaId?: true;
    usuarioId?: true;
    fecha?: true;
    tipo?: true;
    resultado?: true;
    fechaCompromiso?: true;
    montoCompromiso?: true;
    observaciones?: true;
    _all?: true;
};
export type GestionCobranzaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GestionCobranzaWhereInput;
    orderBy?: Prisma.GestionCobranzaOrderByWithRelationInput | Prisma.GestionCobranzaOrderByWithRelationInput[];
    cursor?: Prisma.GestionCobranzaWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | GestionCobranzaCountAggregateInputType;
    _avg?: GestionCobranzaAvgAggregateInputType;
    _sum?: GestionCobranzaSumAggregateInputType;
    _min?: GestionCobranzaMinAggregateInputType;
    _max?: GestionCobranzaMaxAggregateInputType;
};
export type GetGestionCobranzaAggregateType<T extends GestionCobranzaAggregateArgs> = {
    [P in keyof T & keyof AggregateGestionCobranza]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateGestionCobranza[P]> : Prisma.GetScalarType<T[P], AggregateGestionCobranza[P]>;
};
export type GestionCobranzaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GestionCobranzaWhereInput;
    orderBy?: Prisma.GestionCobranzaOrderByWithAggregationInput | Prisma.GestionCobranzaOrderByWithAggregationInput[];
    by: Prisma.GestionCobranzaScalarFieldEnum[] | Prisma.GestionCobranzaScalarFieldEnum;
    having?: Prisma.GestionCobranzaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: GestionCobranzaCountAggregateInputType | true;
    _avg?: GestionCobranzaAvgAggregateInputType;
    _sum?: GestionCobranzaSumAggregateInputType;
    _min?: GestionCobranzaMinAggregateInputType;
    _max?: GestionCobranzaMaxAggregateInputType;
};
export type GestionCobranzaGroupByOutputType = {
    id: number;
    prestamoId: number;
    cuotaId: number | null;
    usuarioId: number;
    fecha: Date;
    tipo: $Enums.TipoGestion;
    resultado: $Enums.ResultadoGestion;
    fechaCompromiso: Date | null;
    montoCompromiso: runtime.Decimal | null;
    observaciones: string | null;
    _count: GestionCobranzaCountAggregateOutputType | null;
    _avg: GestionCobranzaAvgAggregateOutputType | null;
    _sum: GestionCobranzaSumAggregateOutputType | null;
    _min: GestionCobranzaMinAggregateOutputType | null;
    _max: GestionCobranzaMaxAggregateOutputType | null;
};
export type GetGestionCobranzaGroupByPayload<T extends GestionCobranzaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<GestionCobranzaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof GestionCobranzaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], GestionCobranzaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], GestionCobranzaGroupByOutputType[P]>;
}>>;
export type GestionCobranzaWhereInput = {
    AND?: Prisma.GestionCobranzaWhereInput | Prisma.GestionCobranzaWhereInput[];
    OR?: Prisma.GestionCobranzaWhereInput[];
    NOT?: Prisma.GestionCobranzaWhereInput | Prisma.GestionCobranzaWhereInput[];
    id?: Prisma.IntFilter<"GestionCobranza"> | number;
    prestamoId?: Prisma.IntFilter<"GestionCobranza"> | number;
    cuotaId?: Prisma.IntNullableFilter<"GestionCobranza"> | number | null;
    usuarioId?: Prisma.IntFilter<"GestionCobranza"> | number;
    fecha?: Prisma.DateTimeFilter<"GestionCobranza"> | Date | string;
    tipo?: Prisma.EnumTipoGestionFilter<"GestionCobranza"> | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFilter<"GestionCobranza"> | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.DateTimeNullableFilter<"GestionCobranza"> | Date | string | null;
    montoCompromiso?: Prisma.DecimalNullableFilter<"GestionCobranza"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.StringNullableFilter<"GestionCobranza"> | string | null;
    prestamo?: Prisma.XOR<Prisma.PrestamoScalarRelationFilter, Prisma.PrestamoWhereInput>;
    cuota?: Prisma.XOR<Prisma.CuotaNullableScalarRelationFilter, Prisma.CuotaWhereInput> | null;
    usuario?: Prisma.XOR<Prisma.UsuarioScalarRelationFilter, Prisma.UsuarioWhereInput>;
};
export type GestionCobranzaOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    prestamoId?: Prisma.SortOrder;
    cuotaId?: Prisma.SortOrderInput | Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    resultado?: Prisma.SortOrder;
    fechaCompromiso?: Prisma.SortOrderInput | Prisma.SortOrder;
    montoCompromiso?: Prisma.SortOrderInput | Prisma.SortOrder;
    observaciones?: Prisma.SortOrderInput | Prisma.SortOrder;
    prestamo?: Prisma.PrestamoOrderByWithRelationInput;
    cuota?: Prisma.CuotaOrderByWithRelationInput;
    usuario?: Prisma.UsuarioOrderByWithRelationInput;
};
export type GestionCobranzaWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.GestionCobranzaWhereInput | Prisma.GestionCobranzaWhereInput[];
    OR?: Prisma.GestionCobranzaWhereInput[];
    NOT?: Prisma.GestionCobranzaWhereInput | Prisma.GestionCobranzaWhereInput[];
    prestamoId?: Prisma.IntFilter<"GestionCobranza"> | number;
    cuotaId?: Prisma.IntNullableFilter<"GestionCobranza"> | number | null;
    usuarioId?: Prisma.IntFilter<"GestionCobranza"> | number;
    fecha?: Prisma.DateTimeFilter<"GestionCobranza"> | Date | string;
    tipo?: Prisma.EnumTipoGestionFilter<"GestionCobranza"> | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFilter<"GestionCobranza"> | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.DateTimeNullableFilter<"GestionCobranza"> | Date | string | null;
    montoCompromiso?: Prisma.DecimalNullableFilter<"GestionCobranza"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.StringNullableFilter<"GestionCobranza"> | string | null;
    prestamo?: Prisma.XOR<Prisma.PrestamoScalarRelationFilter, Prisma.PrestamoWhereInput>;
    cuota?: Prisma.XOR<Prisma.CuotaNullableScalarRelationFilter, Prisma.CuotaWhereInput> | null;
    usuario?: Prisma.XOR<Prisma.UsuarioScalarRelationFilter, Prisma.UsuarioWhereInput>;
}, "id">;
export type GestionCobranzaOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    prestamoId?: Prisma.SortOrder;
    cuotaId?: Prisma.SortOrderInput | Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    resultado?: Prisma.SortOrder;
    fechaCompromiso?: Prisma.SortOrderInput | Prisma.SortOrder;
    montoCompromiso?: Prisma.SortOrderInput | Prisma.SortOrder;
    observaciones?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.GestionCobranzaCountOrderByAggregateInput;
    _avg?: Prisma.GestionCobranzaAvgOrderByAggregateInput;
    _max?: Prisma.GestionCobranzaMaxOrderByAggregateInput;
    _min?: Prisma.GestionCobranzaMinOrderByAggregateInput;
    _sum?: Prisma.GestionCobranzaSumOrderByAggregateInput;
};
export type GestionCobranzaScalarWhereWithAggregatesInput = {
    AND?: Prisma.GestionCobranzaScalarWhereWithAggregatesInput | Prisma.GestionCobranzaScalarWhereWithAggregatesInput[];
    OR?: Prisma.GestionCobranzaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.GestionCobranzaScalarWhereWithAggregatesInput | Prisma.GestionCobranzaScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"GestionCobranza"> | number;
    prestamoId?: Prisma.IntWithAggregatesFilter<"GestionCobranza"> | number;
    cuotaId?: Prisma.IntNullableWithAggregatesFilter<"GestionCobranza"> | number | null;
    usuarioId?: Prisma.IntWithAggregatesFilter<"GestionCobranza"> | number;
    fecha?: Prisma.DateTimeWithAggregatesFilter<"GestionCobranza"> | Date | string;
    tipo?: Prisma.EnumTipoGestionWithAggregatesFilter<"GestionCobranza"> | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionWithAggregatesFilter<"GestionCobranza"> | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.DateTimeNullableWithAggregatesFilter<"GestionCobranza"> | Date | string | null;
    montoCompromiso?: Prisma.DecimalNullableWithAggregatesFilter<"GestionCobranza"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.StringNullableWithAggregatesFilter<"GestionCobranza"> | string | null;
};
export type GestionCobranzaCreateInput = {
    fecha?: Date | string;
    tipo: $Enums.TipoGestion;
    resultado: $Enums.ResultadoGestion;
    fechaCompromiso?: Date | string | null;
    montoCompromiso?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: string | null;
    prestamo: Prisma.PrestamoCreateNestedOneWithoutGestionesInput;
    cuota?: Prisma.CuotaCreateNestedOneWithoutGestionesInput;
    usuario: Prisma.UsuarioCreateNestedOneWithoutGestionesInput;
};
export type GestionCobranzaUncheckedCreateInput = {
    id?: number;
    prestamoId: number;
    cuotaId?: number | null;
    usuarioId: number;
    fecha?: Date | string;
    tipo: $Enums.TipoGestion;
    resultado: $Enums.ResultadoGestion;
    fechaCompromiso?: Date | string | null;
    montoCompromiso?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: string | null;
};
export type GestionCobranzaUpdateInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tipo?: Prisma.EnumTipoGestionFieldUpdateOperationsInput | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFieldUpdateOperationsInput | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    montoCompromiso?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    prestamo?: Prisma.PrestamoUpdateOneRequiredWithoutGestionesNestedInput;
    cuota?: Prisma.CuotaUpdateOneWithoutGestionesNestedInput;
    usuario?: Prisma.UsuarioUpdateOneRequiredWithoutGestionesNestedInput;
};
export type GestionCobranzaUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    prestamoId?: Prisma.IntFieldUpdateOperationsInput | number;
    cuotaId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    usuarioId?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tipo?: Prisma.EnumTipoGestionFieldUpdateOperationsInput | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFieldUpdateOperationsInput | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    montoCompromiso?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type GestionCobranzaCreateManyInput = {
    id?: number;
    prestamoId: number;
    cuotaId?: number | null;
    usuarioId: number;
    fecha?: Date | string;
    tipo: $Enums.TipoGestion;
    resultado: $Enums.ResultadoGestion;
    fechaCompromiso?: Date | string | null;
    montoCompromiso?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: string | null;
};
export type GestionCobranzaUpdateManyMutationInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tipo?: Prisma.EnumTipoGestionFieldUpdateOperationsInput | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFieldUpdateOperationsInput | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    montoCompromiso?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type GestionCobranzaUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    prestamoId?: Prisma.IntFieldUpdateOperationsInput | number;
    cuotaId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    usuarioId?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tipo?: Prisma.EnumTipoGestionFieldUpdateOperationsInput | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFieldUpdateOperationsInput | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    montoCompromiso?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type GestionCobranzaListRelationFilter = {
    every?: Prisma.GestionCobranzaWhereInput;
    some?: Prisma.GestionCobranzaWhereInput;
    none?: Prisma.GestionCobranzaWhereInput;
};
export type GestionCobranzaOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type GestionCobranzaCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    prestamoId?: Prisma.SortOrder;
    cuotaId?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    resultado?: Prisma.SortOrder;
    fechaCompromiso?: Prisma.SortOrder;
    montoCompromiso?: Prisma.SortOrder;
    observaciones?: Prisma.SortOrder;
};
export type GestionCobranzaAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    prestamoId?: Prisma.SortOrder;
    cuotaId?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    montoCompromiso?: Prisma.SortOrder;
};
export type GestionCobranzaMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    prestamoId?: Prisma.SortOrder;
    cuotaId?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    resultado?: Prisma.SortOrder;
    fechaCompromiso?: Prisma.SortOrder;
    montoCompromiso?: Prisma.SortOrder;
    observaciones?: Prisma.SortOrder;
};
export type GestionCobranzaMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    prestamoId?: Prisma.SortOrder;
    cuotaId?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    resultado?: Prisma.SortOrder;
    fechaCompromiso?: Prisma.SortOrder;
    montoCompromiso?: Prisma.SortOrder;
    observaciones?: Prisma.SortOrder;
};
export type GestionCobranzaSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    prestamoId?: Prisma.SortOrder;
    cuotaId?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    montoCompromiso?: Prisma.SortOrder;
};
export type GestionCobranzaCreateNestedManyWithoutUsuarioInput = {
    create?: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutUsuarioInput, Prisma.GestionCobranzaUncheckedCreateWithoutUsuarioInput> | Prisma.GestionCobranzaCreateWithoutUsuarioInput[] | Prisma.GestionCobranzaUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.GestionCobranzaCreateOrConnectWithoutUsuarioInput | Prisma.GestionCobranzaCreateOrConnectWithoutUsuarioInput[];
    createMany?: Prisma.GestionCobranzaCreateManyUsuarioInputEnvelope;
    connect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
};
export type GestionCobranzaUncheckedCreateNestedManyWithoutUsuarioInput = {
    create?: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutUsuarioInput, Prisma.GestionCobranzaUncheckedCreateWithoutUsuarioInput> | Prisma.GestionCobranzaCreateWithoutUsuarioInput[] | Prisma.GestionCobranzaUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.GestionCobranzaCreateOrConnectWithoutUsuarioInput | Prisma.GestionCobranzaCreateOrConnectWithoutUsuarioInput[];
    createMany?: Prisma.GestionCobranzaCreateManyUsuarioInputEnvelope;
    connect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
};
export type GestionCobranzaUpdateManyWithoutUsuarioNestedInput = {
    create?: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutUsuarioInput, Prisma.GestionCobranzaUncheckedCreateWithoutUsuarioInput> | Prisma.GestionCobranzaCreateWithoutUsuarioInput[] | Prisma.GestionCobranzaUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.GestionCobranzaCreateOrConnectWithoutUsuarioInput | Prisma.GestionCobranzaCreateOrConnectWithoutUsuarioInput[];
    upsert?: Prisma.GestionCobranzaUpsertWithWhereUniqueWithoutUsuarioInput | Prisma.GestionCobranzaUpsertWithWhereUniqueWithoutUsuarioInput[];
    createMany?: Prisma.GestionCobranzaCreateManyUsuarioInputEnvelope;
    set?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    disconnect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    delete?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    connect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    update?: Prisma.GestionCobranzaUpdateWithWhereUniqueWithoutUsuarioInput | Prisma.GestionCobranzaUpdateWithWhereUniqueWithoutUsuarioInput[];
    updateMany?: Prisma.GestionCobranzaUpdateManyWithWhereWithoutUsuarioInput | Prisma.GestionCobranzaUpdateManyWithWhereWithoutUsuarioInput[];
    deleteMany?: Prisma.GestionCobranzaScalarWhereInput | Prisma.GestionCobranzaScalarWhereInput[];
};
export type GestionCobranzaUncheckedUpdateManyWithoutUsuarioNestedInput = {
    create?: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutUsuarioInput, Prisma.GestionCobranzaUncheckedCreateWithoutUsuarioInput> | Prisma.GestionCobranzaCreateWithoutUsuarioInput[] | Prisma.GestionCobranzaUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.GestionCobranzaCreateOrConnectWithoutUsuarioInput | Prisma.GestionCobranzaCreateOrConnectWithoutUsuarioInput[];
    upsert?: Prisma.GestionCobranzaUpsertWithWhereUniqueWithoutUsuarioInput | Prisma.GestionCobranzaUpsertWithWhereUniqueWithoutUsuarioInput[];
    createMany?: Prisma.GestionCobranzaCreateManyUsuarioInputEnvelope;
    set?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    disconnect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    delete?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    connect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    update?: Prisma.GestionCobranzaUpdateWithWhereUniqueWithoutUsuarioInput | Prisma.GestionCobranzaUpdateWithWhereUniqueWithoutUsuarioInput[];
    updateMany?: Prisma.GestionCobranzaUpdateManyWithWhereWithoutUsuarioInput | Prisma.GestionCobranzaUpdateManyWithWhereWithoutUsuarioInput[];
    deleteMany?: Prisma.GestionCobranzaScalarWhereInput | Prisma.GestionCobranzaScalarWhereInput[];
};
export type GestionCobranzaCreateNestedManyWithoutPrestamoInput = {
    create?: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutPrestamoInput, Prisma.GestionCobranzaUncheckedCreateWithoutPrestamoInput> | Prisma.GestionCobranzaCreateWithoutPrestamoInput[] | Prisma.GestionCobranzaUncheckedCreateWithoutPrestamoInput[];
    connectOrCreate?: Prisma.GestionCobranzaCreateOrConnectWithoutPrestamoInput | Prisma.GestionCobranzaCreateOrConnectWithoutPrestamoInput[];
    createMany?: Prisma.GestionCobranzaCreateManyPrestamoInputEnvelope;
    connect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
};
export type GestionCobranzaUncheckedCreateNestedManyWithoutPrestamoInput = {
    create?: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutPrestamoInput, Prisma.GestionCobranzaUncheckedCreateWithoutPrestamoInput> | Prisma.GestionCobranzaCreateWithoutPrestamoInput[] | Prisma.GestionCobranzaUncheckedCreateWithoutPrestamoInput[];
    connectOrCreate?: Prisma.GestionCobranzaCreateOrConnectWithoutPrestamoInput | Prisma.GestionCobranzaCreateOrConnectWithoutPrestamoInput[];
    createMany?: Prisma.GestionCobranzaCreateManyPrestamoInputEnvelope;
    connect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
};
export type GestionCobranzaUpdateManyWithoutPrestamoNestedInput = {
    create?: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutPrestamoInput, Prisma.GestionCobranzaUncheckedCreateWithoutPrestamoInput> | Prisma.GestionCobranzaCreateWithoutPrestamoInput[] | Prisma.GestionCobranzaUncheckedCreateWithoutPrestamoInput[];
    connectOrCreate?: Prisma.GestionCobranzaCreateOrConnectWithoutPrestamoInput | Prisma.GestionCobranzaCreateOrConnectWithoutPrestamoInput[];
    upsert?: Prisma.GestionCobranzaUpsertWithWhereUniqueWithoutPrestamoInput | Prisma.GestionCobranzaUpsertWithWhereUniqueWithoutPrestamoInput[];
    createMany?: Prisma.GestionCobranzaCreateManyPrestamoInputEnvelope;
    set?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    disconnect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    delete?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    connect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    update?: Prisma.GestionCobranzaUpdateWithWhereUniqueWithoutPrestamoInput | Prisma.GestionCobranzaUpdateWithWhereUniqueWithoutPrestamoInput[];
    updateMany?: Prisma.GestionCobranzaUpdateManyWithWhereWithoutPrestamoInput | Prisma.GestionCobranzaUpdateManyWithWhereWithoutPrestamoInput[];
    deleteMany?: Prisma.GestionCobranzaScalarWhereInput | Prisma.GestionCobranzaScalarWhereInput[];
};
export type GestionCobranzaUncheckedUpdateManyWithoutPrestamoNestedInput = {
    create?: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutPrestamoInput, Prisma.GestionCobranzaUncheckedCreateWithoutPrestamoInput> | Prisma.GestionCobranzaCreateWithoutPrestamoInput[] | Prisma.GestionCobranzaUncheckedCreateWithoutPrestamoInput[];
    connectOrCreate?: Prisma.GestionCobranzaCreateOrConnectWithoutPrestamoInput | Prisma.GestionCobranzaCreateOrConnectWithoutPrestamoInput[];
    upsert?: Prisma.GestionCobranzaUpsertWithWhereUniqueWithoutPrestamoInput | Prisma.GestionCobranzaUpsertWithWhereUniqueWithoutPrestamoInput[];
    createMany?: Prisma.GestionCobranzaCreateManyPrestamoInputEnvelope;
    set?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    disconnect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    delete?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    connect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    update?: Prisma.GestionCobranzaUpdateWithWhereUniqueWithoutPrestamoInput | Prisma.GestionCobranzaUpdateWithWhereUniqueWithoutPrestamoInput[];
    updateMany?: Prisma.GestionCobranzaUpdateManyWithWhereWithoutPrestamoInput | Prisma.GestionCobranzaUpdateManyWithWhereWithoutPrestamoInput[];
    deleteMany?: Prisma.GestionCobranzaScalarWhereInput | Prisma.GestionCobranzaScalarWhereInput[];
};
export type GestionCobranzaCreateNestedManyWithoutCuotaInput = {
    create?: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutCuotaInput, Prisma.GestionCobranzaUncheckedCreateWithoutCuotaInput> | Prisma.GestionCobranzaCreateWithoutCuotaInput[] | Prisma.GestionCobranzaUncheckedCreateWithoutCuotaInput[];
    connectOrCreate?: Prisma.GestionCobranzaCreateOrConnectWithoutCuotaInput | Prisma.GestionCobranzaCreateOrConnectWithoutCuotaInput[];
    createMany?: Prisma.GestionCobranzaCreateManyCuotaInputEnvelope;
    connect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
};
export type GestionCobranzaUncheckedCreateNestedManyWithoutCuotaInput = {
    create?: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutCuotaInput, Prisma.GestionCobranzaUncheckedCreateWithoutCuotaInput> | Prisma.GestionCobranzaCreateWithoutCuotaInput[] | Prisma.GestionCobranzaUncheckedCreateWithoutCuotaInput[];
    connectOrCreate?: Prisma.GestionCobranzaCreateOrConnectWithoutCuotaInput | Prisma.GestionCobranzaCreateOrConnectWithoutCuotaInput[];
    createMany?: Prisma.GestionCobranzaCreateManyCuotaInputEnvelope;
    connect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
};
export type GestionCobranzaUpdateManyWithoutCuotaNestedInput = {
    create?: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutCuotaInput, Prisma.GestionCobranzaUncheckedCreateWithoutCuotaInput> | Prisma.GestionCobranzaCreateWithoutCuotaInput[] | Prisma.GestionCobranzaUncheckedCreateWithoutCuotaInput[];
    connectOrCreate?: Prisma.GestionCobranzaCreateOrConnectWithoutCuotaInput | Prisma.GestionCobranzaCreateOrConnectWithoutCuotaInput[];
    upsert?: Prisma.GestionCobranzaUpsertWithWhereUniqueWithoutCuotaInput | Prisma.GestionCobranzaUpsertWithWhereUniqueWithoutCuotaInput[];
    createMany?: Prisma.GestionCobranzaCreateManyCuotaInputEnvelope;
    set?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    disconnect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    delete?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    connect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    update?: Prisma.GestionCobranzaUpdateWithWhereUniqueWithoutCuotaInput | Prisma.GestionCobranzaUpdateWithWhereUniqueWithoutCuotaInput[];
    updateMany?: Prisma.GestionCobranzaUpdateManyWithWhereWithoutCuotaInput | Prisma.GestionCobranzaUpdateManyWithWhereWithoutCuotaInput[];
    deleteMany?: Prisma.GestionCobranzaScalarWhereInput | Prisma.GestionCobranzaScalarWhereInput[];
};
export type GestionCobranzaUncheckedUpdateManyWithoutCuotaNestedInput = {
    create?: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutCuotaInput, Prisma.GestionCobranzaUncheckedCreateWithoutCuotaInput> | Prisma.GestionCobranzaCreateWithoutCuotaInput[] | Prisma.GestionCobranzaUncheckedCreateWithoutCuotaInput[];
    connectOrCreate?: Prisma.GestionCobranzaCreateOrConnectWithoutCuotaInput | Prisma.GestionCobranzaCreateOrConnectWithoutCuotaInput[];
    upsert?: Prisma.GestionCobranzaUpsertWithWhereUniqueWithoutCuotaInput | Prisma.GestionCobranzaUpsertWithWhereUniqueWithoutCuotaInput[];
    createMany?: Prisma.GestionCobranzaCreateManyCuotaInputEnvelope;
    set?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    disconnect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    delete?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    connect?: Prisma.GestionCobranzaWhereUniqueInput | Prisma.GestionCobranzaWhereUniqueInput[];
    update?: Prisma.GestionCobranzaUpdateWithWhereUniqueWithoutCuotaInput | Prisma.GestionCobranzaUpdateWithWhereUniqueWithoutCuotaInput[];
    updateMany?: Prisma.GestionCobranzaUpdateManyWithWhereWithoutCuotaInput | Prisma.GestionCobranzaUpdateManyWithWhereWithoutCuotaInput[];
    deleteMany?: Prisma.GestionCobranzaScalarWhereInput | Prisma.GestionCobranzaScalarWhereInput[];
};
export type EnumTipoGestionFieldUpdateOperationsInput = {
    set?: $Enums.TipoGestion;
};
export type EnumResultadoGestionFieldUpdateOperationsInput = {
    set?: $Enums.ResultadoGestion;
};
export type GestionCobranzaCreateWithoutUsuarioInput = {
    fecha?: Date | string;
    tipo: $Enums.TipoGestion;
    resultado: $Enums.ResultadoGestion;
    fechaCompromiso?: Date | string | null;
    montoCompromiso?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: string | null;
    prestamo: Prisma.PrestamoCreateNestedOneWithoutGestionesInput;
    cuota?: Prisma.CuotaCreateNestedOneWithoutGestionesInput;
};
export type GestionCobranzaUncheckedCreateWithoutUsuarioInput = {
    id?: number;
    prestamoId: number;
    cuotaId?: number | null;
    fecha?: Date | string;
    tipo: $Enums.TipoGestion;
    resultado: $Enums.ResultadoGestion;
    fechaCompromiso?: Date | string | null;
    montoCompromiso?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: string | null;
};
export type GestionCobranzaCreateOrConnectWithoutUsuarioInput = {
    where: Prisma.GestionCobranzaWhereUniqueInput;
    create: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutUsuarioInput, Prisma.GestionCobranzaUncheckedCreateWithoutUsuarioInput>;
};
export type GestionCobranzaCreateManyUsuarioInputEnvelope = {
    data: Prisma.GestionCobranzaCreateManyUsuarioInput | Prisma.GestionCobranzaCreateManyUsuarioInput[];
    skipDuplicates?: boolean;
};
export type GestionCobranzaUpsertWithWhereUniqueWithoutUsuarioInput = {
    where: Prisma.GestionCobranzaWhereUniqueInput;
    update: Prisma.XOR<Prisma.GestionCobranzaUpdateWithoutUsuarioInput, Prisma.GestionCobranzaUncheckedUpdateWithoutUsuarioInput>;
    create: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutUsuarioInput, Prisma.GestionCobranzaUncheckedCreateWithoutUsuarioInput>;
};
export type GestionCobranzaUpdateWithWhereUniqueWithoutUsuarioInput = {
    where: Prisma.GestionCobranzaWhereUniqueInput;
    data: Prisma.XOR<Prisma.GestionCobranzaUpdateWithoutUsuarioInput, Prisma.GestionCobranzaUncheckedUpdateWithoutUsuarioInput>;
};
export type GestionCobranzaUpdateManyWithWhereWithoutUsuarioInput = {
    where: Prisma.GestionCobranzaScalarWhereInput;
    data: Prisma.XOR<Prisma.GestionCobranzaUpdateManyMutationInput, Prisma.GestionCobranzaUncheckedUpdateManyWithoutUsuarioInput>;
};
export type GestionCobranzaScalarWhereInput = {
    AND?: Prisma.GestionCobranzaScalarWhereInput | Prisma.GestionCobranzaScalarWhereInput[];
    OR?: Prisma.GestionCobranzaScalarWhereInput[];
    NOT?: Prisma.GestionCobranzaScalarWhereInput | Prisma.GestionCobranzaScalarWhereInput[];
    id?: Prisma.IntFilter<"GestionCobranza"> | number;
    prestamoId?: Prisma.IntFilter<"GestionCobranza"> | number;
    cuotaId?: Prisma.IntNullableFilter<"GestionCobranza"> | number | null;
    usuarioId?: Prisma.IntFilter<"GestionCobranza"> | number;
    fecha?: Prisma.DateTimeFilter<"GestionCobranza"> | Date | string;
    tipo?: Prisma.EnumTipoGestionFilter<"GestionCobranza"> | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFilter<"GestionCobranza"> | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.DateTimeNullableFilter<"GestionCobranza"> | Date | string | null;
    montoCompromiso?: Prisma.DecimalNullableFilter<"GestionCobranza"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.StringNullableFilter<"GestionCobranza"> | string | null;
};
export type GestionCobranzaCreateWithoutPrestamoInput = {
    fecha?: Date | string;
    tipo: $Enums.TipoGestion;
    resultado: $Enums.ResultadoGestion;
    fechaCompromiso?: Date | string | null;
    montoCompromiso?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: string | null;
    cuota?: Prisma.CuotaCreateNestedOneWithoutGestionesInput;
    usuario: Prisma.UsuarioCreateNestedOneWithoutGestionesInput;
};
export type GestionCobranzaUncheckedCreateWithoutPrestamoInput = {
    id?: number;
    cuotaId?: number | null;
    usuarioId: number;
    fecha?: Date | string;
    tipo: $Enums.TipoGestion;
    resultado: $Enums.ResultadoGestion;
    fechaCompromiso?: Date | string | null;
    montoCompromiso?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: string | null;
};
export type GestionCobranzaCreateOrConnectWithoutPrestamoInput = {
    where: Prisma.GestionCobranzaWhereUniqueInput;
    create: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutPrestamoInput, Prisma.GestionCobranzaUncheckedCreateWithoutPrestamoInput>;
};
export type GestionCobranzaCreateManyPrestamoInputEnvelope = {
    data: Prisma.GestionCobranzaCreateManyPrestamoInput | Prisma.GestionCobranzaCreateManyPrestamoInput[];
    skipDuplicates?: boolean;
};
export type GestionCobranzaUpsertWithWhereUniqueWithoutPrestamoInput = {
    where: Prisma.GestionCobranzaWhereUniqueInput;
    update: Prisma.XOR<Prisma.GestionCobranzaUpdateWithoutPrestamoInput, Prisma.GestionCobranzaUncheckedUpdateWithoutPrestamoInput>;
    create: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutPrestamoInput, Prisma.GestionCobranzaUncheckedCreateWithoutPrestamoInput>;
};
export type GestionCobranzaUpdateWithWhereUniqueWithoutPrestamoInput = {
    where: Prisma.GestionCobranzaWhereUniqueInput;
    data: Prisma.XOR<Prisma.GestionCobranzaUpdateWithoutPrestamoInput, Prisma.GestionCobranzaUncheckedUpdateWithoutPrestamoInput>;
};
export type GestionCobranzaUpdateManyWithWhereWithoutPrestamoInput = {
    where: Prisma.GestionCobranzaScalarWhereInput;
    data: Prisma.XOR<Prisma.GestionCobranzaUpdateManyMutationInput, Prisma.GestionCobranzaUncheckedUpdateManyWithoutPrestamoInput>;
};
export type GestionCobranzaCreateWithoutCuotaInput = {
    fecha?: Date | string;
    tipo: $Enums.TipoGestion;
    resultado: $Enums.ResultadoGestion;
    fechaCompromiso?: Date | string | null;
    montoCompromiso?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: string | null;
    prestamo: Prisma.PrestamoCreateNestedOneWithoutGestionesInput;
    usuario: Prisma.UsuarioCreateNestedOneWithoutGestionesInput;
};
export type GestionCobranzaUncheckedCreateWithoutCuotaInput = {
    id?: number;
    prestamoId: number;
    usuarioId: number;
    fecha?: Date | string;
    tipo: $Enums.TipoGestion;
    resultado: $Enums.ResultadoGestion;
    fechaCompromiso?: Date | string | null;
    montoCompromiso?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: string | null;
};
export type GestionCobranzaCreateOrConnectWithoutCuotaInput = {
    where: Prisma.GestionCobranzaWhereUniqueInput;
    create: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutCuotaInput, Prisma.GestionCobranzaUncheckedCreateWithoutCuotaInput>;
};
export type GestionCobranzaCreateManyCuotaInputEnvelope = {
    data: Prisma.GestionCobranzaCreateManyCuotaInput | Prisma.GestionCobranzaCreateManyCuotaInput[];
    skipDuplicates?: boolean;
};
export type GestionCobranzaUpsertWithWhereUniqueWithoutCuotaInput = {
    where: Prisma.GestionCobranzaWhereUniqueInput;
    update: Prisma.XOR<Prisma.GestionCobranzaUpdateWithoutCuotaInput, Prisma.GestionCobranzaUncheckedUpdateWithoutCuotaInput>;
    create: Prisma.XOR<Prisma.GestionCobranzaCreateWithoutCuotaInput, Prisma.GestionCobranzaUncheckedCreateWithoutCuotaInput>;
};
export type GestionCobranzaUpdateWithWhereUniqueWithoutCuotaInput = {
    where: Prisma.GestionCobranzaWhereUniqueInput;
    data: Prisma.XOR<Prisma.GestionCobranzaUpdateWithoutCuotaInput, Prisma.GestionCobranzaUncheckedUpdateWithoutCuotaInput>;
};
export type GestionCobranzaUpdateManyWithWhereWithoutCuotaInput = {
    where: Prisma.GestionCobranzaScalarWhereInput;
    data: Prisma.XOR<Prisma.GestionCobranzaUpdateManyMutationInput, Prisma.GestionCobranzaUncheckedUpdateManyWithoutCuotaInput>;
};
export type GestionCobranzaCreateManyUsuarioInput = {
    id?: number;
    prestamoId: number;
    cuotaId?: number | null;
    fecha?: Date | string;
    tipo: $Enums.TipoGestion;
    resultado: $Enums.ResultadoGestion;
    fechaCompromiso?: Date | string | null;
    montoCompromiso?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: string | null;
};
export type GestionCobranzaUpdateWithoutUsuarioInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tipo?: Prisma.EnumTipoGestionFieldUpdateOperationsInput | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFieldUpdateOperationsInput | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    montoCompromiso?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    prestamo?: Prisma.PrestamoUpdateOneRequiredWithoutGestionesNestedInput;
    cuota?: Prisma.CuotaUpdateOneWithoutGestionesNestedInput;
};
export type GestionCobranzaUncheckedUpdateWithoutUsuarioInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    prestamoId?: Prisma.IntFieldUpdateOperationsInput | number;
    cuotaId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tipo?: Prisma.EnumTipoGestionFieldUpdateOperationsInput | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFieldUpdateOperationsInput | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    montoCompromiso?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type GestionCobranzaUncheckedUpdateManyWithoutUsuarioInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    prestamoId?: Prisma.IntFieldUpdateOperationsInput | number;
    cuotaId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tipo?: Prisma.EnumTipoGestionFieldUpdateOperationsInput | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFieldUpdateOperationsInput | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    montoCompromiso?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type GestionCobranzaCreateManyPrestamoInput = {
    id?: number;
    cuotaId?: number | null;
    usuarioId: number;
    fecha?: Date | string;
    tipo: $Enums.TipoGestion;
    resultado: $Enums.ResultadoGestion;
    fechaCompromiso?: Date | string | null;
    montoCompromiso?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: string | null;
};
export type GestionCobranzaUpdateWithoutPrestamoInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tipo?: Prisma.EnumTipoGestionFieldUpdateOperationsInput | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFieldUpdateOperationsInput | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    montoCompromiso?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cuota?: Prisma.CuotaUpdateOneWithoutGestionesNestedInput;
    usuario?: Prisma.UsuarioUpdateOneRequiredWithoutGestionesNestedInput;
};
export type GestionCobranzaUncheckedUpdateWithoutPrestamoInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    cuotaId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    usuarioId?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tipo?: Prisma.EnumTipoGestionFieldUpdateOperationsInput | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFieldUpdateOperationsInput | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    montoCompromiso?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type GestionCobranzaUncheckedUpdateManyWithoutPrestamoInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    cuotaId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    usuarioId?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tipo?: Prisma.EnumTipoGestionFieldUpdateOperationsInput | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFieldUpdateOperationsInput | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    montoCompromiso?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type GestionCobranzaCreateManyCuotaInput = {
    id?: number;
    prestamoId: number;
    usuarioId: number;
    fecha?: Date | string;
    tipo: $Enums.TipoGestion;
    resultado: $Enums.ResultadoGestion;
    fechaCompromiso?: Date | string | null;
    montoCompromiso?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: string | null;
};
export type GestionCobranzaUpdateWithoutCuotaInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tipo?: Prisma.EnumTipoGestionFieldUpdateOperationsInput | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFieldUpdateOperationsInput | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    montoCompromiso?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    prestamo?: Prisma.PrestamoUpdateOneRequiredWithoutGestionesNestedInput;
    usuario?: Prisma.UsuarioUpdateOneRequiredWithoutGestionesNestedInput;
};
export type GestionCobranzaUncheckedUpdateWithoutCuotaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    prestamoId?: Prisma.IntFieldUpdateOperationsInput | number;
    usuarioId?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tipo?: Prisma.EnumTipoGestionFieldUpdateOperationsInput | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFieldUpdateOperationsInput | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    montoCompromiso?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type GestionCobranzaUncheckedUpdateManyWithoutCuotaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    prestamoId?: Prisma.IntFieldUpdateOperationsInput | number;
    usuarioId?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tipo?: Prisma.EnumTipoGestionFieldUpdateOperationsInput | $Enums.TipoGestion;
    resultado?: Prisma.EnumResultadoGestionFieldUpdateOperationsInput | $Enums.ResultadoGestion;
    fechaCompromiso?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    montoCompromiso?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type GestionCobranzaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    prestamoId?: boolean;
    cuotaId?: boolean;
    usuarioId?: boolean;
    fecha?: boolean;
    tipo?: boolean;
    resultado?: boolean;
    fechaCompromiso?: boolean;
    montoCompromiso?: boolean;
    observaciones?: boolean;
    prestamo?: boolean | Prisma.PrestamoDefaultArgs<ExtArgs>;
    cuota?: boolean | Prisma.GestionCobranza$cuotaArgs<ExtArgs>;
    usuario?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["gestionCobranza"]>;
export type GestionCobranzaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    prestamoId?: boolean;
    cuotaId?: boolean;
    usuarioId?: boolean;
    fecha?: boolean;
    tipo?: boolean;
    resultado?: boolean;
    fechaCompromiso?: boolean;
    montoCompromiso?: boolean;
    observaciones?: boolean;
    prestamo?: boolean | Prisma.PrestamoDefaultArgs<ExtArgs>;
    cuota?: boolean | Prisma.GestionCobranza$cuotaArgs<ExtArgs>;
    usuario?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["gestionCobranza"]>;
export type GestionCobranzaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    prestamoId?: boolean;
    cuotaId?: boolean;
    usuarioId?: boolean;
    fecha?: boolean;
    tipo?: boolean;
    resultado?: boolean;
    fechaCompromiso?: boolean;
    montoCompromiso?: boolean;
    observaciones?: boolean;
    prestamo?: boolean | Prisma.PrestamoDefaultArgs<ExtArgs>;
    cuota?: boolean | Prisma.GestionCobranza$cuotaArgs<ExtArgs>;
    usuario?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["gestionCobranza"]>;
export type GestionCobranzaSelectScalar = {
    id?: boolean;
    prestamoId?: boolean;
    cuotaId?: boolean;
    usuarioId?: boolean;
    fecha?: boolean;
    tipo?: boolean;
    resultado?: boolean;
    fechaCompromiso?: boolean;
    montoCompromiso?: boolean;
    observaciones?: boolean;
};
export type GestionCobranzaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "prestamoId" | "cuotaId" | "usuarioId" | "fecha" | "tipo" | "resultado" | "fechaCompromiso" | "montoCompromiso" | "observaciones", ExtArgs["result"]["gestionCobranza"]>;
export type GestionCobranzaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    prestamo?: boolean | Prisma.PrestamoDefaultArgs<ExtArgs>;
    cuota?: boolean | Prisma.GestionCobranza$cuotaArgs<ExtArgs>;
    usuario?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
};
export type GestionCobranzaIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    prestamo?: boolean | Prisma.PrestamoDefaultArgs<ExtArgs>;
    cuota?: boolean | Prisma.GestionCobranza$cuotaArgs<ExtArgs>;
    usuario?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
};
export type GestionCobranzaIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    prestamo?: boolean | Prisma.PrestamoDefaultArgs<ExtArgs>;
    cuota?: boolean | Prisma.GestionCobranza$cuotaArgs<ExtArgs>;
    usuario?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
};
export type $GestionCobranzaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "GestionCobranza";
    objects: {
        prestamo: Prisma.$PrestamoPayload<ExtArgs>;
        cuota: Prisma.$CuotaPayload<ExtArgs> | null;
        usuario: Prisma.$UsuarioPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        prestamoId: number;
        cuotaId: number | null;
        usuarioId: number;
        fecha: Date;
        tipo: $Enums.TipoGestion;
        resultado: $Enums.ResultadoGestion;
        fechaCompromiso: Date | null;
        montoCompromiso: runtime.Decimal | null;
        observaciones: string | null;
    }, ExtArgs["result"]["gestionCobranza"]>;
    composites: {};
};
export type GestionCobranzaGetPayload<S extends boolean | null | undefined | GestionCobranzaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$GestionCobranzaPayload, S>;
export type GestionCobranzaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<GestionCobranzaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: GestionCobranzaCountAggregateInputType | true;
};
export interface GestionCobranzaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['GestionCobranza'];
        meta: {
            name: 'GestionCobranza';
        };
    };
    findUnique<T extends GestionCobranzaFindUniqueArgs>(args: Prisma.SelectSubset<T, GestionCobranzaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__GestionCobranzaClient<runtime.Types.Result.GetResult<Prisma.$GestionCobranzaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends GestionCobranzaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, GestionCobranzaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__GestionCobranzaClient<runtime.Types.Result.GetResult<Prisma.$GestionCobranzaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends GestionCobranzaFindFirstArgs>(args?: Prisma.SelectSubset<T, GestionCobranzaFindFirstArgs<ExtArgs>>): Prisma.Prisma__GestionCobranzaClient<runtime.Types.Result.GetResult<Prisma.$GestionCobranzaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends GestionCobranzaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, GestionCobranzaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__GestionCobranzaClient<runtime.Types.Result.GetResult<Prisma.$GestionCobranzaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends GestionCobranzaFindManyArgs>(args?: Prisma.SelectSubset<T, GestionCobranzaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GestionCobranzaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends GestionCobranzaCreateArgs>(args: Prisma.SelectSubset<T, GestionCobranzaCreateArgs<ExtArgs>>): Prisma.Prisma__GestionCobranzaClient<runtime.Types.Result.GetResult<Prisma.$GestionCobranzaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends GestionCobranzaCreateManyArgs>(args?: Prisma.SelectSubset<T, GestionCobranzaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends GestionCobranzaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, GestionCobranzaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GestionCobranzaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends GestionCobranzaDeleteArgs>(args: Prisma.SelectSubset<T, GestionCobranzaDeleteArgs<ExtArgs>>): Prisma.Prisma__GestionCobranzaClient<runtime.Types.Result.GetResult<Prisma.$GestionCobranzaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends GestionCobranzaUpdateArgs>(args: Prisma.SelectSubset<T, GestionCobranzaUpdateArgs<ExtArgs>>): Prisma.Prisma__GestionCobranzaClient<runtime.Types.Result.GetResult<Prisma.$GestionCobranzaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends GestionCobranzaDeleteManyArgs>(args?: Prisma.SelectSubset<T, GestionCobranzaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends GestionCobranzaUpdateManyArgs>(args: Prisma.SelectSubset<T, GestionCobranzaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends GestionCobranzaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, GestionCobranzaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GestionCobranzaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends GestionCobranzaUpsertArgs>(args: Prisma.SelectSubset<T, GestionCobranzaUpsertArgs<ExtArgs>>): Prisma.Prisma__GestionCobranzaClient<runtime.Types.Result.GetResult<Prisma.$GestionCobranzaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends GestionCobranzaCountArgs>(args?: Prisma.Subset<T, GestionCobranzaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], GestionCobranzaCountAggregateOutputType> : number>;
    aggregate<T extends GestionCobranzaAggregateArgs>(args: Prisma.Subset<T, GestionCobranzaAggregateArgs>): Prisma.PrismaPromise<GetGestionCobranzaAggregateType<T>>;
    groupBy<T extends GestionCobranzaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: GestionCobranzaGroupByArgs['orderBy'];
    } : {
        orderBy?: GestionCobranzaGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, GestionCobranzaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGestionCobranzaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: GestionCobranzaFieldRefs;
}
export interface Prisma__GestionCobranzaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    prestamo<T extends Prisma.PrestamoDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PrestamoDefaultArgs<ExtArgs>>): Prisma.Prisma__PrestamoClient<runtime.Types.Result.GetResult<Prisma.$PrestamoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    cuota<T extends Prisma.GestionCobranza$cuotaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GestionCobranza$cuotaArgs<ExtArgs>>): Prisma.Prisma__CuotaClient<runtime.Types.Result.GetResult<Prisma.$CuotaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    usuario<T extends Prisma.UsuarioDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsuarioDefaultArgs<ExtArgs>>): Prisma.Prisma__UsuarioClient<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface GestionCobranzaFieldRefs {
    readonly id: Prisma.FieldRef<"GestionCobranza", 'Int'>;
    readonly prestamoId: Prisma.FieldRef<"GestionCobranza", 'Int'>;
    readonly cuotaId: Prisma.FieldRef<"GestionCobranza", 'Int'>;
    readonly usuarioId: Prisma.FieldRef<"GestionCobranza", 'Int'>;
    readonly fecha: Prisma.FieldRef<"GestionCobranza", 'DateTime'>;
    readonly tipo: Prisma.FieldRef<"GestionCobranza", 'TipoGestion'>;
    readonly resultado: Prisma.FieldRef<"GestionCobranza", 'ResultadoGestion'>;
    readonly fechaCompromiso: Prisma.FieldRef<"GestionCobranza", 'DateTime'>;
    readonly montoCompromiso: Prisma.FieldRef<"GestionCobranza", 'Decimal'>;
    readonly observaciones: Prisma.FieldRef<"GestionCobranza", 'String'>;
}
export type GestionCobranzaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GestionCobranzaSelect<ExtArgs> | null;
    omit?: Prisma.GestionCobranzaOmit<ExtArgs> | null;
    include?: Prisma.GestionCobranzaInclude<ExtArgs> | null;
    where: Prisma.GestionCobranzaWhereUniqueInput;
};
export type GestionCobranzaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GestionCobranzaSelect<ExtArgs> | null;
    omit?: Prisma.GestionCobranzaOmit<ExtArgs> | null;
    include?: Prisma.GestionCobranzaInclude<ExtArgs> | null;
    where: Prisma.GestionCobranzaWhereUniqueInput;
};
export type GestionCobranzaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GestionCobranzaSelect<ExtArgs> | null;
    omit?: Prisma.GestionCobranzaOmit<ExtArgs> | null;
    include?: Prisma.GestionCobranzaInclude<ExtArgs> | null;
    where?: Prisma.GestionCobranzaWhereInput;
    orderBy?: Prisma.GestionCobranzaOrderByWithRelationInput | Prisma.GestionCobranzaOrderByWithRelationInput[];
    cursor?: Prisma.GestionCobranzaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GestionCobranzaScalarFieldEnum | Prisma.GestionCobranzaScalarFieldEnum[];
};
export type GestionCobranzaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GestionCobranzaSelect<ExtArgs> | null;
    omit?: Prisma.GestionCobranzaOmit<ExtArgs> | null;
    include?: Prisma.GestionCobranzaInclude<ExtArgs> | null;
    where?: Prisma.GestionCobranzaWhereInput;
    orderBy?: Prisma.GestionCobranzaOrderByWithRelationInput | Prisma.GestionCobranzaOrderByWithRelationInput[];
    cursor?: Prisma.GestionCobranzaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GestionCobranzaScalarFieldEnum | Prisma.GestionCobranzaScalarFieldEnum[];
};
export type GestionCobranzaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GestionCobranzaSelect<ExtArgs> | null;
    omit?: Prisma.GestionCobranzaOmit<ExtArgs> | null;
    include?: Prisma.GestionCobranzaInclude<ExtArgs> | null;
    where?: Prisma.GestionCobranzaWhereInput;
    orderBy?: Prisma.GestionCobranzaOrderByWithRelationInput | Prisma.GestionCobranzaOrderByWithRelationInput[];
    cursor?: Prisma.GestionCobranzaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GestionCobranzaScalarFieldEnum | Prisma.GestionCobranzaScalarFieldEnum[];
};
export type GestionCobranzaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GestionCobranzaSelect<ExtArgs> | null;
    omit?: Prisma.GestionCobranzaOmit<ExtArgs> | null;
    include?: Prisma.GestionCobranzaInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GestionCobranzaCreateInput, Prisma.GestionCobranzaUncheckedCreateInput>;
};
export type GestionCobranzaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.GestionCobranzaCreateManyInput | Prisma.GestionCobranzaCreateManyInput[];
    skipDuplicates?: boolean;
};
export type GestionCobranzaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GestionCobranzaSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GestionCobranzaOmit<ExtArgs> | null;
    data: Prisma.GestionCobranzaCreateManyInput | Prisma.GestionCobranzaCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.GestionCobranzaIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type GestionCobranzaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GestionCobranzaSelect<ExtArgs> | null;
    omit?: Prisma.GestionCobranzaOmit<ExtArgs> | null;
    include?: Prisma.GestionCobranzaInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GestionCobranzaUpdateInput, Prisma.GestionCobranzaUncheckedUpdateInput>;
    where: Prisma.GestionCobranzaWhereUniqueInput;
};
export type GestionCobranzaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.GestionCobranzaUpdateManyMutationInput, Prisma.GestionCobranzaUncheckedUpdateManyInput>;
    where?: Prisma.GestionCobranzaWhereInput;
    limit?: number;
};
export type GestionCobranzaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GestionCobranzaSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GestionCobranzaOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GestionCobranzaUpdateManyMutationInput, Prisma.GestionCobranzaUncheckedUpdateManyInput>;
    where?: Prisma.GestionCobranzaWhereInput;
    limit?: number;
    include?: Prisma.GestionCobranzaIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type GestionCobranzaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GestionCobranzaSelect<ExtArgs> | null;
    omit?: Prisma.GestionCobranzaOmit<ExtArgs> | null;
    include?: Prisma.GestionCobranzaInclude<ExtArgs> | null;
    where: Prisma.GestionCobranzaWhereUniqueInput;
    create: Prisma.XOR<Prisma.GestionCobranzaCreateInput, Prisma.GestionCobranzaUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.GestionCobranzaUpdateInput, Prisma.GestionCobranzaUncheckedUpdateInput>;
};
export type GestionCobranzaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GestionCobranzaSelect<ExtArgs> | null;
    omit?: Prisma.GestionCobranzaOmit<ExtArgs> | null;
    include?: Prisma.GestionCobranzaInclude<ExtArgs> | null;
    where: Prisma.GestionCobranzaWhereUniqueInput;
};
export type GestionCobranzaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GestionCobranzaWhereInput;
    limit?: number;
};
export type GestionCobranza$cuotaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CuotaSelect<ExtArgs> | null;
    omit?: Prisma.CuotaOmit<ExtArgs> | null;
    include?: Prisma.CuotaInclude<ExtArgs> | null;
    where?: Prisma.CuotaWhereInput;
};
export type GestionCobranzaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GestionCobranzaSelect<ExtArgs> | null;
    omit?: Prisma.GestionCobranzaOmit<ExtArgs> | null;
    include?: Prisma.GestionCobranzaInclude<ExtArgs> | null;
};
