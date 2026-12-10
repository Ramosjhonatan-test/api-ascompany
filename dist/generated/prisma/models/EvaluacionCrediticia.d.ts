import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type EvaluacionCrediticiaModel = runtime.Types.Result.DefaultSelection<Prisma.$EvaluacionCrediticiaPayload>;
export type AggregateEvaluacionCrediticia = {
    _count: EvaluacionCrediticiaCountAggregateOutputType | null;
    _avg: EvaluacionCrediticiaAvgAggregateOutputType | null;
    _sum: EvaluacionCrediticiaSumAggregateOutputType | null;
    _min: EvaluacionCrediticiaMinAggregateOutputType | null;
    _max: EvaluacionCrediticiaMaxAggregateOutputType | null;
};
export type EvaluacionCrediticiaAvgAggregateOutputType = {
    id: number | null;
    clienteId: number | null;
    ventasMensuales: runtime.Decimal | null;
    costoVentas: runtime.Decimal | null;
    gastosOperativos: runtime.Decimal | null;
    gastosFamiliares: runtime.Decimal | null;
    otrosIngresos: runtime.Decimal | null;
    otrasDeudas: runtime.Decimal | null;
    saldoDisponible: runtime.Decimal | null;
    margenSeguridad: runtime.Decimal | null;
    capacidadPago: runtime.Decimal | null;
    evaluadoPorId: number | null;
};
export type EvaluacionCrediticiaSumAggregateOutputType = {
    id: number | null;
    clienteId: number | null;
    ventasMensuales: runtime.Decimal | null;
    costoVentas: runtime.Decimal | null;
    gastosOperativos: runtime.Decimal | null;
    gastosFamiliares: runtime.Decimal | null;
    otrosIngresos: runtime.Decimal | null;
    otrasDeudas: runtime.Decimal | null;
    saldoDisponible: runtime.Decimal | null;
    margenSeguridad: runtime.Decimal | null;
    capacidadPago: runtime.Decimal | null;
    evaluadoPorId: number | null;
};
export type EvaluacionCrediticiaMinAggregateOutputType = {
    id: number | null;
    clienteId: number | null;
    fecha: Date | null;
    ventasMensuales: runtime.Decimal | null;
    costoVentas: runtime.Decimal | null;
    gastosOperativos: runtime.Decimal | null;
    gastosFamiliares: runtime.Decimal | null;
    otrosIngresos: runtime.Decimal | null;
    otrasDeudas: runtime.Decimal | null;
    saldoDisponible: runtime.Decimal | null;
    margenSeguridad: runtime.Decimal | null;
    capacidadPago: runtime.Decimal | null;
    observaciones: string | null;
    evaluadoPorId: number | null;
};
export type EvaluacionCrediticiaMaxAggregateOutputType = {
    id: number | null;
    clienteId: number | null;
    fecha: Date | null;
    ventasMensuales: runtime.Decimal | null;
    costoVentas: runtime.Decimal | null;
    gastosOperativos: runtime.Decimal | null;
    gastosFamiliares: runtime.Decimal | null;
    otrosIngresos: runtime.Decimal | null;
    otrasDeudas: runtime.Decimal | null;
    saldoDisponible: runtime.Decimal | null;
    margenSeguridad: runtime.Decimal | null;
    capacidadPago: runtime.Decimal | null;
    observaciones: string | null;
    evaluadoPorId: number | null;
};
export type EvaluacionCrediticiaCountAggregateOutputType = {
    id: number;
    clienteId: number;
    fecha: number;
    ventasMensuales: number;
    costoVentas: number;
    gastosOperativos: number;
    gastosFamiliares: number;
    otrosIngresos: number;
    otrasDeudas: number;
    saldoDisponible: number;
    margenSeguridad: number;
    capacidadPago: number;
    observaciones: number;
    evaluadoPorId: number;
    _all: number;
};
export type EvaluacionCrediticiaAvgAggregateInputType = {
    id?: true;
    clienteId?: true;
    ventasMensuales?: true;
    costoVentas?: true;
    gastosOperativos?: true;
    gastosFamiliares?: true;
    otrosIngresos?: true;
    otrasDeudas?: true;
    saldoDisponible?: true;
    margenSeguridad?: true;
    capacidadPago?: true;
    evaluadoPorId?: true;
};
export type EvaluacionCrediticiaSumAggregateInputType = {
    id?: true;
    clienteId?: true;
    ventasMensuales?: true;
    costoVentas?: true;
    gastosOperativos?: true;
    gastosFamiliares?: true;
    otrosIngresos?: true;
    otrasDeudas?: true;
    saldoDisponible?: true;
    margenSeguridad?: true;
    capacidadPago?: true;
    evaluadoPorId?: true;
};
export type EvaluacionCrediticiaMinAggregateInputType = {
    id?: true;
    clienteId?: true;
    fecha?: true;
    ventasMensuales?: true;
    costoVentas?: true;
    gastosOperativos?: true;
    gastosFamiliares?: true;
    otrosIngresos?: true;
    otrasDeudas?: true;
    saldoDisponible?: true;
    margenSeguridad?: true;
    capacidadPago?: true;
    observaciones?: true;
    evaluadoPorId?: true;
};
export type EvaluacionCrediticiaMaxAggregateInputType = {
    id?: true;
    clienteId?: true;
    fecha?: true;
    ventasMensuales?: true;
    costoVentas?: true;
    gastosOperativos?: true;
    gastosFamiliares?: true;
    otrosIngresos?: true;
    otrasDeudas?: true;
    saldoDisponible?: true;
    margenSeguridad?: true;
    capacidadPago?: true;
    observaciones?: true;
    evaluadoPorId?: true;
};
export type EvaluacionCrediticiaCountAggregateInputType = {
    id?: true;
    clienteId?: true;
    fecha?: true;
    ventasMensuales?: true;
    costoVentas?: true;
    gastosOperativos?: true;
    gastosFamiliares?: true;
    otrosIngresos?: true;
    otrasDeudas?: true;
    saldoDisponible?: true;
    margenSeguridad?: true;
    capacidadPago?: true;
    observaciones?: true;
    evaluadoPorId?: true;
    _all?: true;
};
export type EvaluacionCrediticiaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EvaluacionCrediticiaWhereInput;
    orderBy?: Prisma.EvaluacionCrediticiaOrderByWithRelationInput | Prisma.EvaluacionCrediticiaOrderByWithRelationInput[];
    cursor?: Prisma.EvaluacionCrediticiaWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | EvaluacionCrediticiaCountAggregateInputType;
    _avg?: EvaluacionCrediticiaAvgAggregateInputType;
    _sum?: EvaluacionCrediticiaSumAggregateInputType;
    _min?: EvaluacionCrediticiaMinAggregateInputType;
    _max?: EvaluacionCrediticiaMaxAggregateInputType;
};
export type GetEvaluacionCrediticiaAggregateType<T extends EvaluacionCrediticiaAggregateArgs> = {
    [P in keyof T & keyof AggregateEvaluacionCrediticia]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEvaluacionCrediticia[P]> : Prisma.GetScalarType<T[P], AggregateEvaluacionCrediticia[P]>;
};
export type EvaluacionCrediticiaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EvaluacionCrediticiaWhereInput;
    orderBy?: Prisma.EvaluacionCrediticiaOrderByWithAggregationInput | Prisma.EvaluacionCrediticiaOrderByWithAggregationInput[];
    by: Prisma.EvaluacionCrediticiaScalarFieldEnum[] | Prisma.EvaluacionCrediticiaScalarFieldEnum;
    having?: Prisma.EvaluacionCrediticiaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EvaluacionCrediticiaCountAggregateInputType | true;
    _avg?: EvaluacionCrediticiaAvgAggregateInputType;
    _sum?: EvaluacionCrediticiaSumAggregateInputType;
    _min?: EvaluacionCrediticiaMinAggregateInputType;
    _max?: EvaluacionCrediticiaMaxAggregateInputType;
};
export type EvaluacionCrediticiaGroupByOutputType = {
    id: number;
    clienteId: number;
    fecha: Date;
    ventasMensuales: runtime.Decimal;
    costoVentas: runtime.Decimal;
    gastosOperativos: runtime.Decimal;
    gastosFamiliares: runtime.Decimal;
    otrosIngresos: runtime.Decimal;
    otrasDeudas: runtime.Decimal;
    saldoDisponible: runtime.Decimal;
    margenSeguridad: runtime.Decimal;
    capacidadPago: runtime.Decimal;
    observaciones: string | null;
    evaluadoPorId: number;
    _count: EvaluacionCrediticiaCountAggregateOutputType | null;
    _avg: EvaluacionCrediticiaAvgAggregateOutputType | null;
    _sum: EvaluacionCrediticiaSumAggregateOutputType | null;
    _min: EvaluacionCrediticiaMinAggregateOutputType | null;
    _max: EvaluacionCrediticiaMaxAggregateOutputType | null;
};
export type GetEvaluacionCrediticiaGroupByPayload<T extends EvaluacionCrediticiaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EvaluacionCrediticiaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EvaluacionCrediticiaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EvaluacionCrediticiaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EvaluacionCrediticiaGroupByOutputType[P]>;
}>>;
export type EvaluacionCrediticiaWhereInput = {
    AND?: Prisma.EvaluacionCrediticiaWhereInput | Prisma.EvaluacionCrediticiaWhereInput[];
    OR?: Prisma.EvaluacionCrediticiaWhereInput[];
    NOT?: Prisma.EvaluacionCrediticiaWhereInput | Prisma.EvaluacionCrediticiaWhereInput[];
    id?: Prisma.IntFilter<"EvaluacionCrediticia"> | number;
    clienteId?: Prisma.IntFilter<"EvaluacionCrediticia"> | number;
    fecha?: Prisma.DateTimeFilter<"EvaluacionCrediticia"> | Date | string;
    ventasMensuales?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.StringNullableFilter<"EvaluacionCrediticia"> | string | null;
    evaluadoPorId?: Prisma.IntFilter<"EvaluacionCrediticia"> | number;
    cliente?: Prisma.XOR<Prisma.ClienteScalarRelationFilter, Prisma.ClienteWhereInput>;
    evaluadoPor?: Prisma.XOR<Prisma.UsuarioScalarRelationFilter, Prisma.UsuarioWhereInput>;
    prestamos?: Prisma.PrestamoListRelationFilter;
};
export type EvaluacionCrediticiaOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    clienteId?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    ventasMensuales?: Prisma.SortOrder;
    costoVentas?: Prisma.SortOrder;
    gastosOperativos?: Prisma.SortOrder;
    gastosFamiliares?: Prisma.SortOrder;
    otrosIngresos?: Prisma.SortOrder;
    otrasDeudas?: Prisma.SortOrder;
    saldoDisponible?: Prisma.SortOrder;
    margenSeguridad?: Prisma.SortOrder;
    capacidadPago?: Prisma.SortOrder;
    observaciones?: Prisma.SortOrderInput | Prisma.SortOrder;
    evaluadoPorId?: Prisma.SortOrder;
    cliente?: Prisma.ClienteOrderByWithRelationInput;
    evaluadoPor?: Prisma.UsuarioOrderByWithRelationInput;
    prestamos?: Prisma.PrestamoOrderByRelationAggregateInput;
};
export type EvaluacionCrediticiaWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.EvaluacionCrediticiaWhereInput | Prisma.EvaluacionCrediticiaWhereInput[];
    OR?: Prisma.EvaluacionCrediticiaWhereInput[];
    NOT?: Prisma.EvaluacionCrediticiaWhereInput | Prisma.EvaluacionCrediticiaWhereInput[];
    clienteId?: Prisma.IntFilter<"EvaluacionCrediticia"> | number;
    fecha?: Prisma.DateTimeFilter<"EvaluacionCrediticia"> | Date | string;
    ventasMensuales?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.StringNullableFilter<"EvaluacionCrediticia"> | string | null;
    evaluadoPorId?: Prisma.IntFilter<"EvaluacionCrediticia"> | number;
    cliente?: Prisma.XOR<Prisma.ClienteScalarRelationFilter, Prisma.ClienteWhereInput>;
    evaluadoPor?: Prisma.XOR<Prisma.UsuarioScalarRelationFilter, Prisma.UsuarioWhereInput>;
    prestamos?: Prisma.PrestamoListRelationFilter;
}, "id">;
export type EvaluacionCrediticiaOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    clienteId?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    ventasMensuales?: Prisma.SortOrder;
    costoVentas?: Prisma.SortOrder;
    gastosOperativos?: Prisma.SortOrder;
    gastosFamiliares?: Prisma.SortOrder;
    otrosIngresos?: Prisma.SortOrder;
    otrasDeudas?: Prisma.SortOrder;
    saldoDisponible?: Prisma.SortOrder;
    margenSeguridad?: Prisma.SortOrder;
    capacidadPago?: Prisma.SortOrder;
    observaciones?: Prisma.SortOrderInput | Prisma.SortOrder;
    evaluadoPorId?: Prisma.SortOrder;
    _count?: Prisma.EvaluacionCrediticiaCountOrderByAggregateInput;
    _avg?: Prisma.EvaluacionCrediticiaAvgOrderByAggregateInput;
    _max?: Prisma.EvaluacionCrediticiaMaxOrderByAggregateInput;
    _min?: Prisma.EvaluacionCrediticiaMinOrderByAggregateInput;
    _sum?: Prisma.EvaluacionCrediticiaSumOrderByAggregateInput;
};
export type EvaluacionCrediticiaScalarWhereWithAggregatesInput = {
    AND?: Prisma.EvaluacionCrediticiaScalarWhereWithAggregatesInput | Prisma.EvaluacionCrediticiaScalarWhereWithAggregatesInput[];
    OR?: Prisma.EvaluacionCrediticiaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EvaluacionCrediticiaScalarWhereWithAggregatesInput | Prisma.EvaluacionCrediticiaScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"EvaluacionCrediticia"> | number;
    clienteId?: Prisma.IntWithAggregatesFilter<"EvaluacionCrediticia"> | number;
    fecha?: Prisma.DateTimeWithAggregatesFilter<"EvaluacionCrediticia"> | Date | string;
    ventasMensuales?: Prisma.DecimalWithAggregatesFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalWithAggregatesFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalWithAggregatesFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalWithAggregatesFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalWithAggregatesFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalWithAggregatesFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalWithAggregatesFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalWithAggregatesFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalWithAggregatesFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.StringNullableWithAggregatesFilter<"EvaluacionCrediticia"> | string | null;
    evaluadoPorId?: Prisma.IntWithAggregatesFilter<"EvaluacionCrediticia"> | number;
};
export type EvaluacionCrediticiaCreateInput = {
    fecha?: Date | string;
    ventasMensuales: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible: runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago: runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: string | null;
    cliente: Prisma.ClienteCreateNestedOneWithoutEvaluacionesInput;
    evaluadoPor: Prisma.UsuarioCreateNestedOneWithoutEvaluacionesInput;
    prestamos?: Prisma.PrestamoCreateNestedManyWithoutEvaluacionInput;
};
export type EvaluacionCrediticiaUncheckedCreateInput = {
    id?: number;
    clienteId: number;
    fecha?: Date | string;
    ventasMensuales: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible: runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago: runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: string | null;
    evaluadoPorId: number;
    prestamos?: Prisma.PrestamoUncheckedCreateNestedManyWithoutEvaluacionInput;
};
export type EvaluacionCrediticiaUpdateInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ventasMensuales?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cliente?: Prisma.ClienteUpdateOneRequiredWithoutEvaluacionesNestedInput;
    evaluadoPor?: Prisma.UsuarioUpdateOneRequiredWithoutEvaluacionesNestedInput;
    prestamos?: Prisma.PrestamoUpdateManyWithoutEvaluacionNestedInput;
};
export type EvaluacionCrediticiaUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    clienteId?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ventasMensuales?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evaluadoPorId?: Prisma.IntFieldUpdateOperationsInput | number;
    prestamos?: Prisma.PrestamoUncheckedUpdateManyWithoutEvaluacionNestedInput;
};
export type EvaluacionCrediticiaCreateManyInput = {
    id?: number;
    clienteId: number;
    fecha?: Date | string;
    ventasMensuales: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible: runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago: runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: string | null;
    evaluadoPorId: number;
};
export type EvaluacionCrediticiaUpdateManyMutationInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ventasMensuales?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type EvaluacionCrediticiaUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    clienteId?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ventasMensuales?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evaluadoPorId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type EvaluacionCrediticiaListRelationFilter = {
    every?: Prisma.EvaluacionCrediticiaWhereInput;
    some?: Prisma.EvaluacionCrediticiaWhereInput;
    none?: Prisma.EvaluacionCrediticiaWhereInput;
};
export type EvaluacionCrediticiaOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type EvaluacionCrediticiaCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    clienteId?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    ventasMensuales?: Prisma.SortOrder;
    costoVentas?: Prisma.SortOrder;
    gastosOperativos?: Prisma.SortOrder;
    gastosFamiliares?: Prisma.SortOrder;
    otrosIngresos?: Prisma.SortOrder;
    otrasDeudas?: Prisma.SortOrder;
    saldoDisponible?: Prisma.SortOrder;
    margenSeguridad?: Prisma.SortOrder;
    capacidadPago?: Prisma.SortOrder;
    observaciones?: Prisma.SortOrder;
    evaluadoPorId?: Prisma.SortOrder;
};
export type EvaluacionCrediticiaAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    clienteId?: Prisma.SortOrder;
    ventasMensuales?: Prisma.SortOrder;
    costoVentas?: Prisma.SortOrder;
    gastosOperativos?: Prisma.SortOrder;
    gastosFamiliares?: Prisma.SortOrder;
    otrosIngresos?: Prisma.SortOrder;
    otrasDeudas?: Prisma.SortOrder;
    saldoDisponible?: Prisma.SortOrder;
    margenSeguridad?: Prisma.SortOrder;
    capacidadPago?: Prisma.SortOrder;
    evaluadoPorId?: Prisma.SortOrder;
};
export type EvaluacionCrediticiaMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    clienteId?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    ventasMensuales?: Prisma.SortOrder;
    costoVentas?: Prisma.SortOrder;
    gastosOperativos?: Prisma.SortOrder;
    gastosFamiliares?: Prisma.SortOrder;
    otrosIngresos?: Prisma.SortOrder;
    otrasDeudas?: Prisma.SortOrder;
    saldoDisponible?: Prisma.SortOrder;
    margenSeguridad?: Prisma.SortOrder;
    capacidadPago?: Prisma.SortOrder;
    observaciones?: Prisma.SortOrder;
    evaluadoPorId?: Prisma.SortOrder;
};
export type EvaluacionCrediticiaMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    clienteId?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    ventasMensuales?: Prisma.SortOrder;
    costoVentas?: Prisma.SortOrder;
    gastosOperativos?: Prisma.SortOrder;
    gastosFamiliares?: Prisma.SortOrder;
    otrosIngresos?: Prisma.SortOrder;
    otrasDeudas?: Prisma.SortOrder;
    saldoDisponible?: Prisma.SortOrder;
    margenSeguridad?: Prisma.SortOrder;
    capacidadPago?: Prisma.SortOrder;
    observaciones?: Prisma.SortOrder;
    evaluadoPorId?: Prisma.SortOrder;
};
export type EvaluacionCrediticiaSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    clienteId?: Prisma.SortOrder;
    ventasMensuales?: Prisma.SortOrder;
    costoVentas?: Prisma.SortOrder;
    gastosOperativos?: Prisma.SortOrder;
    gastosFamiliares?: Prisma.SortOrder;
    otrosIngresos?: Prisma.SortOrder;
    otrasDeudas?: Prisma.SortOrder;
    saldoDisponible?: Prisma.SortOrder;
    margenSeguridad?: Prisma.SortOrder;
    capacidadPago?: Prisma.SortOrder;
    evaluadoPorId?: Prisma.SortOrder;
};
export type EvaluacionCrediticiaNullableScalarRelationFilter = {
    is?: Prisma.EvaluacionCrediticiaWhereInput | null;
    isNot?: Prisma.EvaluacionCrediticiaWhereInput | null;
};
export type EvaluacionCrediticiaCreateNestedManyWithoutEvaluadoPorInput = {
    create?: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutEvaluadoPorInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutEvaluadoPorInput> | Prisma.EvaluacionCrediticiaCreateWithoutEvaluadoPorInput[] | Prisma.EvaluacionCrediticiaUncheckedCreateWithoutEvaluadoPorInput[];
    connectOrCreate?: Prisma.EvaluacionCrediticiaCreateOrConnectWithoutEvaluadoPorInput | Prisma.EvaluacionCrediticiaCreateOrConnectWithoutEvaluadoPorInput[];
    createMany?: Prisma.EvaluacionCrediticiaCreateManyEvaluadoPorInputEnvelope;
    connect?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
};
export type EvaluacionCrediticiaUncheckedCreateNestedManyWithoutEvaluadoPorInput = {
    create?: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutEvaluadoPorInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutEvaluadoPorInput> | Prisma.EvaluacionCrediticiaCreateWithoutEvaluadoPorInput[] | Prisma.EvaluacionCrediticiaUncheckedCreateWithoutEvaluadoPorInput[];
    connectOrCreate?: Prisma.EvaluacionCrediticiaCreateOrConnectWithoutEvaluadoPorInput | Prisma.EvaluacionCrediticiaCreateOrConnectWithoutEvaluadoPorInput[];
    createMany?: Prisma.EvaluacionCrediticiaCreateManyEvaluadoPorInputEnvelope;
    connect?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
};
export type EvaluacionCrediticiaUpdateManyWithoutEvaluadoPorNestedInput = {
    create?: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutEvaluadoPorInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutEvaluadoPorInput> | Prisma.EvaluacionCrediticiaCreateWithoutEvaluadoPorInput[] | Prisma.EvaluacionCrediticiaUncheckedCreateWithoutEvaluadoPorInput[];
    connectOrCreate?: Prisma.EvaluacionCrediticiaCreateOrConnectWithoutEvaluadoPorInput | Prisma.EvaluacionCrediticiaCreateOrConnectWithoutEvaluadoPorInput[];
    upsert?: Prisma.EvaluacionCrediticiaUpsertWithWhereUniqueWithoutEvaluadoPorInput | Prisma.EvaluacionCrediticiaUpsertWithWhereUniqueWithoutEvaluadoPorInput[];
    createMany?: Prisma.EvaluacionCrediticiaCreateManyEvaluadoPorInputEnvelope;
    set?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    disconnect?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    delete?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    connect?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    update?: Prisma.EvaluacionCrediticiaUpdateWithWhereUniqueWithoutEvaluadoPorInput | Prisma.EvaluacionCrediticiaUpdateWithWhereUniqueWithoutEvaluadoPorInput[];
    updateMany?: Prisma.EvaluacionCrediticiaUpdateManyWithWhereWithoutEvaluadoPorInput | Prisma.EvaluacionCrediticiaUpdateManyWithWhereWithoutEvaluadoPorInput[];
    deleteMany?: Prisma.EvaluacionCrediticiaScalarWhereInput | Prisma.EvaluacionCrediticiaScalarWhereInput[];
};
export type EvaluacionCrediticiaUncheckedUpdateManyWithoutEvaluadoPorNestedInput = {
    create?: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutEvaluadoPorInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutEvaluadoPorInput> | Prisma.EvaluacionCrediticiaCreateWithoutEvaluadoPorInput[] | Prisma.EvaluacionCrediticiaUncheckedCreateWithoutEvaluadoPorInput[];
    connectOrCreate?: Prisma.EvaluacionCrediticiaCreateOrConnectWithoutEvaluadoPorInput | Prisma.EvaluacionCrediticiaCreateOrConnectWithoutEvaluadoPorInput[];
    upsert?: Prisma.EvaluacionCrediticiaUpsertWithWhereUniqueWithoutEvaluadoPorInput | Prisma.EvaluacionCrediticiaUpsertWithWhereUniqueWithoutEvaluadoPorInput[];
    createMany?: Prisma.EvaluacionCrediticiaCreateManyEvaluadoPorInputEnvelope;
    set?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    disconnect?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    delete?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    connect?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    update?: Prisma.EvaluacionCrediticiaUpdateWithWhereUniqueWithoutEvaluadoPorInput | Prisma.EvaluacionCrediticiaUpdateWithWhereUniqueWithoutEvaluadoPorInput[];
    updateMany?: Prisma.EvaluacionCrediticiaUpdateManyWithWhereWithoutEvaluadoPorInput | Prisma.EvaluacionCrediticiaUpdateManyWithWhereWithoutEvaluadoPorInput[];
    deleteMany?: Prisma.EvaluacionCrediticiaScalarWhereInput | Prisma.EvaluacionCrediticiaScalarWhereInput[];
};
export type EvaluacionCrediticiaCreateNestedManyWithoutClienteInput = {
    create?: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutClienteInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutClienteInput> | Prisma.EvaluacionCrediticiaCreateWithoutClienteInput[] | Prisma.EvaluacionCrediticiaUncheckedCreateWithoutClienteInput[];
    connectOrCreate?: Prisma.EvaluacionCrediticiaCreateOrConnectWithoutClienteInput | Prisma.EvaluacionCrediticiaCreateOrConnectWithoutClienteInput[];
    createMany?: Prisma.EvaluacionCrediticiaCreateManyClienteInputEnvelope;
    connect?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
};
export type EvaluacionCrediticiaUncheckedCreateNestedManyWithoutClienteInput = {
    create?: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutClienteInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutClienteInput> | Prisma.EvaluacionCrediticiaCreateWithoutClienteInput[] | Prisma.EvaluacionCrediticiaUncheckedCreateWithoutClienteInput[];
    connectOrCreate?: Prisma.EvaluacionCrediticiaCreateOrConnectWithoutClienteInput | Prisma.EvaluacionCrediticiaCreateOrConnectWithoutClienteInput[];
    createMany?: Prisma.EvaluacionCrediticiaCreateManyClienteInputEnvelope;
    connect?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
};
export type EvaluacionCrediticiaUpdateManyWithoutClienteNestedInput = {
    create?: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutClienteInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutClienteInput> | Prisma.EvaluacionCrediticiaCreateWithoutClienteInput[] | Prisma.EvaluacionCrediticiaUncheckedCreateWithoutClienteInput[];
    connectOrCreate?: Prisma.EvaluacionCrediticiaCreateOrConnectWithoutClienteInput | Prisma.EvaluacionCrediticiaCreateOrConnectWithoutClienteInput[];
    upsert?: Prisma.EvaluacionCrediticiaUpsertWithWhereUniqueWithoutClienteInput | Prisma.EvaluacionCrediticiaUpsertWithWhereUniqueWithoutClienteInput[];
    createMany?: Prisma.EvaluacionCrediticiaCreateManyClienteInputEnvelope;
    set?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    disconnect?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    delete?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    connect?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    update?: Prisma.EvaluacionCrediticiaUpdateWithWhereUniqueWithoutClienteInput | Prisma.EvaluacionCrediticiaUpdateWithWhereUniqueWithoutClienteInput[];
    updateMany?: Prisma.EvaluacionCrediticiaUpdateManyWithWhereWithoutClienteInput | Prisma.EvaluacionCrediticiaUpdateManyWithWhereWithoutClienteInput[];
    deleteMany?: Prisma.EvaluacionCrediticiaScalarWhereInput | Prisma.EvaluacionCrediticiaScalarWhereInput[];
};
export type EvaluacionCrediticiaUncheckedUpdateManyWithoutClienteNestedInput = {
    create?: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutClienteInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutClienteInput> | Prisma.EvaluacionCrediticiaCreateWithoutClienteInput[] | Prisma.EvaluacionCrediticiaUncheckedCreateWithoutClienteInput[];
    connectOrCreate?: Prisma.EvaluacionCrediticiaCreateOrConnectWithoutClienteInput | Prisma.EvaluacionCrediticiaCreateOrConnectWithoutClienteInput[];
    upsert?: Prisma.EvaluacionCrediticiaUpsertWithWhereUniqueWithoutClienteInput | Prisma.EvaluacionCrediticiaUpsertWithWhereUniqueWithoutClienteInput[];
    createMany?: Prisma.EvaluacionCrediticiaCreateManyClienteInputEnvelope;
    set?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    disconnect?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    delete?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    connect?: Prisma.EvaluacionCrediticiaWhereUniqueInput | Prisma.EvaluacionCrediticiaWhereUniqueInput[];
    update?: Prisma.EvaluacionCrediticiaUpdateWithWhereUniqueWithoutClienteInput | Prisma.EvaluacionCrediticiaUpdateWithWhereUniqueWithoutClienteInput[];
    updateMany?: Prisma.EvaluacionCrediticiaUpdateManyWithWhereWithoutClienteInput | Prisma.EvaluacionCrediticiaUpdateManyWithWhereWithoutClienteInput[];
    deleteMany?: Prisma.EvaluacionCrediticiaScalarWhereInput | Prisma.EvaluacionCrediticiaScalarWhereInput[];
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type EvaluacionCrediticiaCreateNestedOneWithoutPrestamosInput = {
    create?: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutPrestamosInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutPrestamosInput>;
    connectOrCreate?: Prisma.EvaluacionCrediticiaCreateOrConnectWithoutPrestamosInput;
    connect?: Prisma.EvaluacionCrediticiaWhereUniqueInput;
};
export type EvaluacionCrediticiaUpdateOneWithoutPrestamosNestedInput = {
    create?: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutPrestamosInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutPrestamosInput>;
    connectOrCreate?: Prisma.EvaluacionCrediticiaCreateOrConnectWithoutPrestamosInput;
    upsert?: Prisma.EvaluacionCrediticiaUpsertWithoutPrestamosInput;
    disconnect?: Prisma.EvaluacionCrediticiaWhereInput | boolean;
    delete?: Prisma.EvaluacionCrediticiaWhereInput | boolean;
    connect?: Prisma.EvaluacionCrediticiaWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.EvaluacionCrediticiaUpdateToOneWithWhereWithoutPrestamosInput, Prisma.EvaluacionCrediticiaUpdateWithoutPrestamosInput>, Prisma.EvaluacionCrediticiaUncheckedUpdateWithoutPrestamosInput>;
};
export type EvaluacionCrediticiaCreateWithoutEvaluadoPorInput = {
    fecha?: Date | string;
    ventasMensuales: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible: runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago: runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: string | null;
    cliente: Prisma.ClienteCreateNestedOneWithoutEvaluacionesInput;
    prestamos?: Prisma.PrestamoCreateNestedManyWithoutEvaluacionInput;
};
export type EvaluacionCrediticiaUncheckedCreateWithoutEvaluadoPorInput = {
    id?: number;
    clienteId: number;
    fecha?: Date | string;
    ventasMensuales: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible: runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago: runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: string | null;
    prestamos?: Prisma.PrestamoUncheckedCreateNestedManyWithoutEvaluacionInput;
};
export type EvaluacionCrediticiaCreateOrConnectWithoutEvaluadoPorInput = {
    where: Prisma.EvaluacionCrediticiaWhereUniqueInput;
    create: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutEvaluadoPorInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutEvaluadoPorInput>;
};
export type EvaluacionCrediticiaCreateManyEvaluadoPorInputEnvelope = {
    data: Prisma.EvaluacionCrediticiaCreateManyEvaluadoPorInput | Prisma.EvaluacionCrediticiaCreateManyEvaluadoPorInput[];
    skipDuplicates?: boolean;
};
export type EvaluacionCrediticiaUpsertWithWhereUniqueWithoutEvaluadoPorInput = {
    where: Prisma.EvaluacionCrediticiaWhereUniqueInput;
    update: Prisma.XOR<Prisma.EvaluacionCrediticiaUpdateWithoutEvaluadoPorInput, Prisma.EvaluacionCrediticiaUncheckedUpdateWithoutEvaluadoPorInput>;
    create: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutEvaluadoPorInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutEvaluadoPorInput>;
};
export type EvaluacionCrediticiaUpdateWithWhereUniqueWithoutEvaluadoPorInput = {
    where: Prisma.EvaluacionCrediticiaWhereUniqueInput;
    data: Prisma.XOR<Prisma.EvaluacionCrediticiaUpdateWithoutEvaluadoPorInput, Prisma.EvaluacionCrediticiaUncheckedUpdateWithoutEvaluadoPorInput>;
};
export type EvaluacionCrediticiaUpdateManyWithWhereWithoutEvaluadoPorInput = {
    where: Prisma.EvaluacionCrediticiaScalarWhereInput;
    data: Prisma.XOR<Prisma.EvaluacionCrediticiaUpdateManyMutationInput, Prisma.EvaluacionCrediticiaUncheckedUpdateManyWithoutEvaluadoPorInput>;
};
export type EvaluacionCrediticiaScalarWhereInput = {
    AND?: Prisma.EvaluacionCrediticiaScalarWhereInput | Prisma.EvaluacionCrediticiaScalarWhereInput[];
    OR?: Prisma.EvaluacionCrediticiaScalarWhereInput[];
    NOT?: Prisma.EvaluacionCrediticiaScalarWhereInput | Prisma.EvaluacionCrediticiaScalarWhereInput[];
    id?: Prisma.IntFilter<"EvaluacionCrediticia"> | number;
    clienteId?: Prisma.IntFilter<"EvaluacionCrediticia"> | number;
    fecha?: Prisma.DateTimeFilter<"EvaluacionCrediticia"> | Date | string;
    ventasMensuales?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFilter<"EvaluacionCrediticia"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.StringNullableFilter<"EvaluacionCrediticia"> | string | null;
    evaluadoPorId?: Prisma.IntFilter<"EvaluacionCrediticia"> | number;
};
export type EvaluacionCrediticiaCreateWithoutClienteInput = {
    fecha?: Date | string;
    ventasMensuales: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible: runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago: runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: string | null;
    evaluadoPor: Prisma.UsuarioCreateNestedOneWithoutEvaluacionesInput;
    prestamos?: Prisma.PrestamoCreateNestedManyWithoutEvaluacionInput;
};
export type EvaluacionCrediticiaUncheckedCreateWithoutClienteInput = {
    id?: number;
    fecha?: Date | string;
    ventasMensuales: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible: runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago: runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: string | null;
    evaluadoPorId: number;
    prestamos?: Prisma.PrestamoUncheckedCreateNestedManyWithoutEvaluacionInput;
};
export type EvaluacionCrediticiaCreateOrConnectWithoutClienteInput = {
    where: Prisma.EvaluacionCrediticiaWhereUniqueInput;
    create: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutClienteInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutClienteInput>;
};
export type EvaluacionCrediticiaCreateManyClienteInputEnvelope = {
    data: Prisma.EvaluacionCrediticiaCreateManyClienteInput | Prisma.EvaluacionCrediticiaCreateManyClienteInput[];
    skipDuplicates?: boolean;
};
export type EvaluacionCrediticiaUpsertWithWhereUniqueWithoutClienteInput = {
    where: Prisma.EvaluacionCrediticiaWhereUniqueInput;
    update: Prisma.XOR<Prisma.EvaluacionCrediticiaUpdateWithoutClienteInput, Prisma.EvaluacionCrediticiaUncheckedUpdateWithoutClienteInput>;
    create: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutClienteInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutClienteInput>;
};
export type EvaluacionCrediticiaUpdateWithWhereUniqueWithoutClienteInput = {
    where: Prisma.EvaluacionCrediticiaWhereUniqueInput;
    data: Prisma.XOR<Prisma.EvaluacionCrediticiaUpdateWithoutClienteInput, Prisma.EvaluacionCrediticiaUncheckedUpdateWithoutClienteInput>;
};
export type EvaluacionCrediticiaUpdateManyWithWhereWithoutClienteInput = {
    where: Prisma.EvaluacionCrediticiaScalarWhereInput;
    data: Prisma.XOR<Prisma.EvaluacionCrediticiaUpdateManyMutationInput, Prisma.EvaluacionCrediticiaUncheckedUpdateManyWithoutClienteInput>;
};
export type EvaluacionCrediticiaCreateWithoutPrestamosInput = {
    fecha?: Date | string;
    ventasMensuales: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible: runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago: runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: string | null;
    cliente: Prisma.ClienteCreateNestedOneWithoutEvaluacionesInput;
    evaluadoPor: Prisma.UsuarioCreateNestedOneWithoutEvaluacionesInput;
};
export type EvaluacionCrediticiaUncheckedCreateWithoutPrestamosInput = {
    id?: number;
    clienteId: number;
    fecha?: Date | string;
    ventasMensuales: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible: runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago: runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: string | null;
    evaluadoPorId: number;
};
export type EvaluacionCrediticiaCreateOrConnectWithoutPrestamosInput = {
    where: Prisma.EvaluacionCrediticiaWhereUniqueInput;
    create: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutPrestamosInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutPrestamosInput>;
};
export type EvaluacionCrediticiaUpsertWithoutPrestamosInput = {
    update: Prisma.XOR<Prisma.EvaluacionCrediticiaUpdateWithoutPrestamosInput, Prisma.EvaluacionCrediticiaUncheckedUpdateWithoutPrestamosInput>;
    create: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateWithoutPrestamosInput, Prisma.EvaluacionCrediticiaUncheckedCreateWithoutPrestamosInput>;
    where?: Prisma.EvaluacionCrediticiaWhereInput;
};
export type EvaluacionCrediticiaUpdateToOneWithWhereWithoutPrestamosInput = {
    where?: Prisma.EvaluacionCrediticiaWhereInput;
    data: Prisma.XOR<Prisma.EvaluacionCrediticiaUpdateWithoutPrestamosInput, Prisma.EvaluacionCrediticiaUncheckedUpdateWithoutPrestamosInput>;
};
export type EvaluacionCrediticiaUpdateWithoutPrestamosInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ventasMensuales?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cliente?: Prisma.ClienteUpdateOneRequiredWithoutEvaluacionesNestedInput;
    evaluadoPor?: Prisma.UsuarioUpdateOneRequiredWithoutEvaluacionesNestedInput;
};
export type EvaluacionCrediticiaUncheckedUpdateWithoutPrestamosInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    clienteId?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ventasMensuales?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evaluadoPorId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type EvaluacionCrediticiaCreateManyEvaluadoPorInput = {
    id?: number;
    clienteId: number;
    fecha?: Date | string;
    ventasMensuales: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible: runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago: runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: string | null;
};
export type EvaluacionCrediticiaUpdateWithoutEvaluadoPorInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ventasMensuales?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cliente?: Prisma.ClienteUpdateOneRequiredWithoutEvaluacionesNestedInput;
    prestamos?: Prisma.PrestamoUpdateManyWithoutEvaluacionNestedInput;
};
export type EvaluacionCrediticiaUncheckedUpdateWithoutEvaluadoPorInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    clienteId?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ventasMensuales?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    prestamos?: Prisma.PrestamoUncheckedUpdateManyWithoutEvaluacionNestedInput;
};
export type EvaluacionCrediticiaUncheckedUpdateManyWithoutEvaluadoPorInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    clienteId?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ventasMensuales?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type EvaluacionCrediticiaCreateManyClienteInput = {
    id?: number;
    fecha?: Date | string;
    ventasMensuales: runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos: runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible: runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago: runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: string | null;
    evaluadoPorId: number;
};
export type EvaluacionCrediticiaUpdateWithoutClienteInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ventasMensuales?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evaluadoPor?: Prisma.UsuarioUpdateOneRequiredWithoutEvaluacionesNestedInput;
    prestamos?: Prisma.PrestamoUpdateManyWithoutEvaluacionNestedInput;
};
export type EvaluacionCrediticiaUncheckedUpdateWithoutClienteInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ventasMensuales?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evaluadoPorId?: Prisma.IntFieldUpdateOperationsInput | number;
    prestamos?: Prisma.PrestamoUncheckedUpdateManyWithoutEvaluacionNestedInput;
};
export type EvaluacionCrediticiaUncheckedUpdateManyWithoutClienteInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ventasMensuales?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    costoVentas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosOperativos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    gastosFamiliares?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrosIngresos?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    otrasDeudas?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    saldoDisponible?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    margenSeguridad?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    capacidadPago?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    observaciones?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evaluadoPorId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type EvaluacionCrediticiaCountOutputType = {
    prestamos: number;
};
export type EvaluacionCrediticiaCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    prestamos?: boolean | EvaluacionCrediticiaCountOutputTypeCountPrestamosArgs;
};
export type EvaluacionCrediticiaCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EvaluacionCrediticiaCountOutputTypeSelect<ExtArgs> | null;
};
export type EvaluacionCrediticiaCountOutputTypeCountPrestamosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PrestamoWhereInput;
};
export type EvaluacionCrediticiaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    clienteId?: boolean;
    fecha?: boolean;
    ventasMensuales?: boolean;
    costoVentas?: boolean;
    gastosOperativos?: boolean;
    gastosFamiliares?: boolean;
    otrosIngresos?: boolean;
    otrasDeudas?: boolean;
    saldoDisponible?: boolean;
    margenSeguridad?: boolean;
    capacidadPago?: boolean;
    observaciones?: boolean;
    evaluadoPorId?: boolean;
    cliente?: boolean | Prisma.ClienteDefaultArgs<ExtArgs>;
    evaluadoPor?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
    prestamos?: boolean | Prisma.EvaluacionCrediticia$prestamosArgs<ExtArgs>;
    _count?: boolean | Prisma.EvaluacionCrediticiaCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["evaluacionCrediticia"]>;
export type EvaluacionCrediticiaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    clienteId?: boolean;
    fecha?: boolean;
    ventasMensuales?: boolean;
    costoVentas?: boolean;
    gastosOperativos?: boolean;
    gastosFamiliares?: boolean;
    otrosIngresos?: boolean;
    otrasDeudas?: boolean;
    saldoDisponible?: boolean;
    margenSeguridad?: boolean;
    capacidadPago?: boolean;
    observaciones?: boolean;
    evaluadoPorId?: boolean;
    cliente?: boolean | Prisma.ClienteDefaultArgs<ExtArgs>;
    evaluadoPor?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["evaluacionCrediticia"]>;
export type EvaluacionCrediticiaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    clienteId?: boolean;
    fecha?: boolean;
    ventasMensuales?: boolean;
    costoVentas?: boolean;
    gastosOperativos?: boolean;
    gastosFamiliares?: boolean;
    otrosIngresos?: boolean;
    otrasDeudas?: boolean;
    saldoDisponible?: boolean;
    margenSeguridad?: boolean;
    capacidadPago?: boolean;
    observaciones?: boolean;
    evaluadoPorId?: boolean;
    cliente?: boolean | Prisma.ClienteDefaultArgs<ExtArgs>;
    evaluadoPor?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["evaluacionCrediticia"]>;
export type EvaluacionCrediticiaSelectScalar = {
    id?: boolean;
    clienteId?: boolean;
    fecha?: boolean;
    ventasMensuales?: boolean;
    costoVentas?: boolean;
    gastosOperativos?: boolean;
    gastosFamiliares?: boolean;
    otrosIngresos?: boolean;
    otrasDeudas?: boolean;
    saldoDisponible?: boolean;
    margenSeguridad?: boolean;
    capacidadPago?: boolean;
    observaciones?: boolean;
    evaluadoPorId?: boolean;
};
export type EvaluacionCrediticiaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "clienteId" | "fecha" | "ventasMensuales" | "costoVentas" | "gastosOperativos" | "gastosFamiliares" | "otrosIngresos" | "otrasDeudas" | "saldoDisponible" | "margenSeguridad" | "capacidadPago" | "observaciones" | "evaluadoPorId", ExtArgs["result"]["evaluacionCrediticia"]>;
export type EvaluacionCrediticiaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cliente?: boolean | Prisma.ClienteDefaultArgs<ExtArgs>;
    evaluadoPor?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
    prestamos?: boolean | Prisma.EvaluacionCrediticia$prestamosArgs<ExtArgs>;
    _count?: boolean | Prisma.EvaluacionCrediticiaCountOutputTypeDefaultArgs<ExtArgs>;
};
export type EvaluacionCrediticiaIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cliente?: boolean | Prisma.ClienteDefaultArgs<ExtArgs>;
    evaluadoPor?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
};
export type EvaluacionCrediticiaIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cliente?: boolean | Prisma.ClienteDefaultArgs<ExtArgs>;
    evaluadoPor?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
};
export type $EvaluacionCrediticiaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "EvaluacionCrediticia";
    objects: {
        cliente: Prisma.$ClientePayload<ExtArgs>;
        evaluadoPor: Prisma.$UsuarioPayload<ExtArgs>;
        prestamos: Prisma.$PrestamoPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        clienteId: number;
        fecha: Date;
        ventasMensuales: runtime.Decimal;
        costoVentas: runtime.Decimal;
        gastosOperativos: runtime.Decimal;
        gastosFamiliares: runtime.Decimal;
        otrosIngresos: runtime.Decimal;
        otrasDeudas: runtime.Decimal;
        saldoDisponible: runtime.Decimal;
        margenSeguridad: runtime.Decimal;
        capacidadPago: runtime.Decimal;
        observaciones: string | null;
        evaluadoPorId: number;
    }, ExtArgs["result"]["evaluacionCrediticia"]>;
    composites: {};
};
export type EvaluacionCrediticiaGetPayload<S extends boolean | null | undefined | EvaluacionCrediticiaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EvaluacionCrediticiaPayload, S>;
export type EvaluacionCrediticiaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EvaluacionCrediticiaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EvaluacionCrediticiaCountAggregateInputType | true;
};
export interface EvaluacionCrediticiaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['EvaluacionCrediticia'];
        meta: {
            name: 'EvaluacionCrediticia';
        };
    };
    findUnique<T extends EvaluacionCrediticiaFindUniqueArgs>(args: Prisma.SelectSubset<T, EvaluacionCrediticiaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EvaluacionCrediticiaClient<runtime.Types.Result.GetResult<Prisma.$EvaluacionCrediticiaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends EvaluacionCrediticiaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EvaluacionCrediticiaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EvaluacionCrediticiaClient<runtime.Types.Result.GetResult<Prisma.$EvaluacionCrediticiaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends EvaluacionCrediticiaFindFirstArgs>(args?: Prisma.SelectSubset<T, EvaluacionCrediticiaFindFirstArgs<ExtArgs>>): Prisma.Prisma__EvaluacionCrediticiaClient<runtime.Types.Result.GetResult<Prisma.$EvaluacionCrediticiaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends EvaluacionCrediticiaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EvaluacionCrediticiaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EvaluacionCrediticiaClient<runtime.Types.Result.GetResult<Prisma.$EvaluacionCrediticiaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends EvaluacionCrediticiaFindManyArgs>(args?: Prisma.SelectSubset<T, EvaluacionCrediticiaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EvaluacionCrediticiaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends EvaluacionCrediticiaCreateArgs>(args: Prisma.SelectSubset<T, EvaluacionCrediticiaCreateArgs<ExtArgs>>): Prisma.Prisma__EvaluacionCrediticiaClient<runtime.Types.Result.GetResult<Prisma.$EvaluacionCrediticiaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends EvaluacionCrediticiaCreateManyArgs>(args?: Prisma.SelectSubset<T, EvaluacionCrediticiaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends EvaluacionCrediticiaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, EvaluacionCrediticiaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EvaluacionCrediticiaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends EvaluacionCrediticiaDeleteArgs>(args: Prisma.SelectSubset<T, EvaluacionCrediticiaDeleteArgs<ExtArgs>>): Prisma.Prisma__EvaluacionCrediticiaClient<runtime.Types.Result.GetResult<Prisma.$EvaluacionCrediticiaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends EvaluacionCrediticiaUpdateArgs>(args: Prisma.SelectSubset<T, EvaluacionCrediticiaUpdateArgs<ExtArgs>>): Prisma.Prisma__EvaluacionCrediticiaClient<runtime.Types.Result.GetResult<Prisma.$EvaluacionCrediticiaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends EvaluacionCrediticiaDeleteManyArgs>(args?: Prisma.SelectSubset<T, EvaluacionCrediticiaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends EvaluacionCrediticiaUpdateManyArgs>(args: Prisma.SelectSubset<T, EvaluacionCrediticiaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends EvaluacionCrediticiaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, EvaluacionCrediticiaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EvaluacionCrediticiaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends EvaluacionCrediticiaUpsertArgs>(args: Prisma.SelectSubset<T, EvaluacionCrediticiaUpsertArgs<ExtArgs>>): Prisma.Prisma__EvaluacionCrediticiaClient<runtime.Types.Result.GetResult<Prisma.$EvaluacionCrediticiaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends EvaluacionCrediticiaCountArgs>(args?: Prisma.Subset<T, EvaluacionCrediticiaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EvaluacionCrediticiaCountAggregateOutputType> : number>;
    aggregate<T extends EvaluacionCrediticiaAggregateArgs>(args: Prisma.Subset<T, EvaluacionCrediticiaAggregateArgs>): Prisma.PrismaPromise<GetEvaluacionCrediticiaAggregateType<T>>;
    groupBy<T extends EvaluacionCrediticiaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EvaluacionCrediticiaGroupByArgs['orderBy'];
    } : {
        orderBy?: EvaluacionCrediticiaGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EvaluacionCrediticiaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEvaluacionCrediticiaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: EvaluacionCrediticiaFieldRefs;
}
export interface Prisma__EvaluacionCrediticiaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    cliente<T extends Prisma.ClienteDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ClienteDefaultArgs<ExtArgs>>): Prisma.Prisma__ClienteClient<runtime.Types.Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    evaluadoPor<T extends Prisma.UsuarioDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsuarioDefaultArgs<ExtArgs>>): Prisma.Prisma__UsuarioClient<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    prestamos<T extends Prisma.EvaluacionCrediticia$prestamosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EvaluacionCrediticia$prestamosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PrestamoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface EvaluacionCrediticiaFieldRefs {
    readonly id: Prisma.FieldRef<"EvaluacionCrediticia", 'Int'>;
    readonly clienteId: Prisma.FieldRef<"EvaluacionCrediticia", 'Int'>;
    readonly fecha: Prisma.FieldRef<"EvaluacionCrediticia", 'DateTime'>;
    readonly ventasMensuales: Prisma.FieldRef<"EvaluacionCrediticia", 'Decimal'>;
    readonly costoVentas: Prisma.FieldRef<"EvaluacionCrediticia", 'Decimal'>;
    readonly gastosOperativos: Prisma.FieldRef<"EvaluacionCrediticia", 'Decimal'>;
    readonly gastosFamiliares: Prisma.FieldRef<"EvaluacionCrediticia", 'Decimal'>;
    readonly otrosIngresos: Prisma.FieldRef<"EvaluacionCrediticia", 'Decimal'>;
    readonly otrasDeudas: Prisma.FieldRef<"EvaluacionCrediticia", 'Decimal'>;
    readonly saldoDisponible: Prisma.FieldRef<"EvaluacionCrediticia", 'Decimal'>;
    readonly margenSeguridad: Prisma.FieldRef<"EvaluacionCrediticia", 'Decimal'>;
    readonly capacidadPago: Prisma.FieldRef<"EvaluacionCrediticia", 'Decimal'>;
    readonly observaciones: Prisma.FieldRef<"EvaluacionCrediticia", 'String'>;
    readonly evaluadoPorId: Prisma.FieldRef<"EvaluacionCrediticia", 'Int'>;
}
export type EvaluacionCrediticiaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EvaluacionCrediticiaSelect<ExtArgs> | null;
    omit?: Prisma.EvaluacionCrediticiaOmit<ExtArgs> | null;
    include?: Prisma.EvaluacionCrediticiaInclude<ExtArgs> | null;
    where: Prisma.EvaluacionCrediticiaWhereUniqueInput;
};
export type EvaluacionCrediticiaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EvaluacionCrediticiaSelect<ExtArgs> | null;
    omit?: Prisma.EvaluacionCrediticiaOmit<ExtArgs> | null;
    include?: Prisma.EvaluacionCrediticiaInclude<ExtArgs> | null;
    where: Prisma.EvaluacionCrediticiaWhereUniqueInput;
};
export type EvaluacionCrediticiaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EvaluacionCrediticiaSelect<ExtArgs> | null;
    omit?: Prisma.EvaluacionCrediticiaOmit<ExtArgs> | null;
    include?: Prisma.EvaluacionCrediticiaInclude<ExtArgs> | null;
    where?: Prisma.EvaluacionCrediticiaWhereInput;
    orderBy?: Prisma.EvaluacionCrediticiaOrderByWithRelationInput | Prisma.EvaluacionCrediticiaOrderByWithRelationInput[];
    cursor?: Prisma.EvaluacionCrediticiaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EvaluacionCrediticiaScalarFieldEnum | Prisma.EvaluacionCrediticiaScalarFieldEnum[];
};
export type EvaluacionCrediticiaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EvaluacionCrediticiaSelect<ExtArgs> | null;
    omit?: Prisma.EvaluacionCrediticiaOmit<ExtArgs> | null;
    include?: Prisma.EvaluacionCrediticiaInclude<ExtArgs> | null;
    where?: Prisma.EvaluacionCrediticiaWhereInput;
    orderBy?: Prisma.EvaluacionCrediticiaOrderByWithRelationInput | Prisma.EvaluacionCrediticiaOrderByWithRelationInput[];
    cursor?: Prisma.EvaluacionCrediticiaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EvaluacionCrediticiaScalarFieldEnum | Prisma.EvaluacionCrediticiaScalarFieldEnum[];
};
export type EvaluacionCrediticiaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EvaluacionCrediticiaSelect<ExtArgs> | null;
    omit?: Prisma.EvaluacionCrediticiaOmit<ExtArgs> | null;
    include?: Prisma.EvaluacionCrediticiaInclude<ExtArgs> | null;
    where?: Prisma.EvaluacionCrediticiaWhereInput;
    orderBy?: Prisma.EvaluacionCrediticiaOrderByWithRelationInput | Prisma.EvaluacionCrediticiaOrderByWithRelationInput[];
    cursor?: Prisma.EvaluacionCrediticiaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EvaluacionCrediticiaScalarFieldEnum | Prisma.EvaluacionCrediticiaScalarFieldEnum[];
};
export type EvaluacionCrediticiaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EvaluacionCrediticiaSelect<ExtArgs> | null;
    omit?: Prisma.EvaluacionCrediticiaOmit<ExtArgs> | null;
    include?: Prisma.EvaluacionCrediticiaInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateInput, Prisma.EvaluacionCrediticiaUncheckedCreateInput>;
};
export type EvaluacionCrediticiaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.EvaluacionCrediticiaCreateManyInput | Prisma.EvaluacionCrediticiaCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EvaluacionCrediticiaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EvaluacionCrediticiaSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EvaluacionCrediticiaOmit<ExtArgs> | null;
    data: Prisma.EvaluacionCrediticiaCreateManyInput | Prisma.EvaluacionCrediticiaCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.EvaluacionCrediticiaIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type EvaluacionCrediticiaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EvaluacionCrediticiaSelect<ExtArgs> | null;
    omit?: Prisma.EvaluacionCrediticiaOmit<ExtArgs> | null;
    include?: Prisma.EvaluacionCrediticiaInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EvaluacionCrediticiaUpdateInput, Prisma.EvaluacionCrediticiaUncheckedUpdateInput>;
    where: Prisma.EvaluacionCrediticiaWhereUniqueInput;
};
export type EvaluacionCrediticiaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.EvaluacionCrediticiaUpdateManyMutationInput, Prisma.EvaluacionCrediticiaUncheckedUpdateManyInput>;
    where?: Prisma.EvaluacionCrediticiaWhereInput;
    limit?: number;
};
export type EvaluacionCrediticiaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EvaluacionCrediticiaSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EvaluacionCrediticiaOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EvaluacionCrediticiaUpdateManyMutationInput, Prisma.EvaluacionCrediticiaUncheckedUpdateManyInput>;
    where?: Prisma.EvaluacionCrediticiaWhereInput;
    limit?: number;
    include?: Prisma.EvaluacionCrediticiaIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type EvaluacionCrediticiaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EvaluacionCrediticiaSelect<ExtArgs> | null;
    omit?: Prisma.EvaluacionCrediticiaOmit<ExtArgs> | null;
    include?: Prisma.EvaluacionCrediticiaInclude<ExtArgs> | null;
    where: Prisma.EvaluacionCrediticiaWhereUniqueInput;
    create: Prisma.XOR<Prisma.EvaluacionCrediticiaCreateInput, Prisma.EvaluacionCrediticiaUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.EvaluacionCrediticiaUpdateInput, Prisma.EvaluacionCrediticiaUncheckedUpdateInput>;
};
export type EvaluacionCrediticiaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EvaluacionCrediticiaSelect<ExtArgs> | null;
    omit?: Prisma.EvaluacionCrediticiaOmit<ExtArgs> | null;
    include?: Prisma.EvaluacionCrediticiaInclude<ExtArgs> | null;
    where: Prisma.EvaluacionCrediticiaWhereUniqueInput;
};
export type EvaluacionCrediticiaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EvaluacionCrediticiaWhereInput;
    limit?: number;
};
export type EvaluacionCrediticia$prestamosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type EvaluacionCrediticiaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EvaluacionCrediticiaSelect<ExtArgs> | null;
    omit?: Prisma.EvaluacionCrediticiaOmit<ExtArgs> | null;
    include?: Prisma.EvaluacionCrediticiaInclude<ExtArgs> | null;
};
