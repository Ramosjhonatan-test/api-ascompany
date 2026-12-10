import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type DocumentoModel = runtime.Types.Result.DefaultSelection<Prisma.$DocumentoPayload>;
export type AggregateDocumento = {
    _count: DocumentoCountAggregateOutputType | null;
    _avg: DocumentoAvgAggregateOutputType | null;
    _sum: DocumentoSumAggregateOutputType | null;
    _min: DocumentoMinAggregateOutputType | null;
    _max: DocumentoMaxAggregateOutputType | null;
};
export type DocumentoAvgAggregateOutputType = {
    id: number | null;
    clienteId: number | null;
    garanteId: number | null;
    tamano: number | null;
    subidoPorId: number | null;
};
export type DocumentoSumAggregateOutputType = {
    id: number | null;
    clienteId: number | null;
    garanteId: number | null;
    tamano: number | null;
    subidoPorId: number | null;
};
export type DocumentoMinAggregateOutputType = {
    id: number | null;
    clienteId: number | null;
    garanteId: number | null;
    tipo: $Enums.TipoDocumento | null;
    nombreOriginal: string | null;
    archivo: string | null;
    mimeType: string | null;
    tamano: number | null;
    sha256: string | null;
    observacion: string | null;
    subidoPorId: number | null;
    creadoEn: Date | null;
};
export type DocumentoMaxAggregateOutputType = {
    id: number | null;
    clienteId: number | null;
    garanteId: number | null;
    tipo: $Enums.TipoDocumento | null;
    nombreOriginal: string | null;
    archivo: string | null;
    mimeType: string | null;
    tamano: number | null;
    sha256: string | null;
    observacion: string | null;
    subidoPorId: number | null;
    creadoEn: Date | null;
};
export type DocumentoCountAggregateOutputType = {
    id: number;
    clienteId: number;
    garanteId: number;
    tipo: number;
    nombreOriginal: number;
    archivo: number;
    mimeType: number;
    tamano: number;
    sha256: number;
    observacion: number;
    subidoPorId: number;
    creadoEn: number;
    _all: number;
};
export type DocumentoAvgAggregateInputType = {
    id?: true;
    clienteId?: true;
    garanteId?: true;
    tamano?: true;
    subidoPorId?: true;
};
export type DocumentoSumAggregateInputType = {
    id?: true;
    clienteId?: true;
    garanteId?: true;
    tamano?: true;
    subidoPorId?: true;
};
export type DocumentoMinAggregateInputType = {
    id?: true;
    clienteId?: true;
    garanteId?: true;
    tipo?: true;
    nombreOriginal?: true;
    archivo?: true;
    mimeType?: true;
    tamano?: true;
    sha256?: true;
    observacion?: true;
    subidoPorId?: true;
    creadoEn?: true;
};
export type DocumentoMaxAggregateInputType = {
    id?: true;
    clienteId?: true;
    garanteId?: true;
    tipo?: true;
    nombreOriginal?: true;
    archivo?: true;
    mimeType?: true;
    tamano?: true;
    sha256?: true;
    observacion?: true;
    subidoPorId?: true;
    creadoEn?: true;
};
export type DocumentoCountAggregateInputType = {
    id?: true;
    clienteId?: true;
    garanteId?: true;
    tipo?: true;
    nombreOriginal?: true;
    archivo?: true;
    mimeType?: true;
    tamano?: true;
    sha256?: true;
    observacion?: true;
    subidoPorId?: true;
    creadoEn?: true;
    _all?: true;
};
export type DocumentoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DocumentoWhereInput;
    orderBy?: Prisma.DocumentoOrderByWithRelationInput | Prisma.DocumentoOrderByWithRelationInput[];
    cursor?: Prisma.DocumentoWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | DocumentoCountAggregateInputType;
    _avg?: DocumentoAvgAggregateInputType;
    _sum?: DocumentoSumAggregateInputType;
    _min?: DocumentoMinAggregateInputType;
    _max?: DocumentoMaxAggregateInputType;
};
export type GetDocumentoAggregateType<T extends DocumentoAggregateArgs> = {
    [P in keyof T & keyof AggregateDocumento]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDocumento[P]> : Prisma.GetScalarType<T[P], AggregateDocumento[P]>;
};
export type DocumentoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DocumentoWhereInput;
    orderBy?: Prisma.DocumentoOrderByWithAggregationInput | Prisma.DocumentoOrderByWithAggregationInput[];
    by: Prisma.DocumentoScalarFieldEnum[] | Prisma.DocumentoScalarFieldEnum;
    having?: Prisma.DocumentoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DocumentoCountAggregateInputType | true;
    _avg?: DocumentoAvgAggregateInputType;
    _sum?: DocumentoSumAggregateInputType;
    _min?: DocumentoMinAggregateInputType;
    _max?: DocumentoMaxAggregateInputType;
};
export type DocumentoGroupByOutputType = {
    id: number;
    clienteId: number | null;
    garanteId: number | null;
    tipo: $Enums.TipoDocumento;
    nombreOriginal: string;
    archivo: string;
    mimeType: string;
    tamano: number;
    sha256: string;
    observacion: string | null;
    subidoPorId: number | null;
    creadoEn: Date;
    _count: DocumentoCountAggregateOutputType | null;
    _avg: DocumentoAvgAggregateOutputType | null;
    _sum: DocumentoSumAggregateOutputType | null;
    _min: DocumentoMinAggregateOutputType | null;
    _max: DocumentoMaxAggregateOutputType | null;
};
export type GetDocumentoGroupByPayload<T extends DocumentoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DocumentoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DocumentoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DocumentoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DocumentoGroupByOutputType[P]>;
}>>;
export type DocumentoWhereInput = {
    AND?: Prisma.DocumentoWhereInput | Prisma.DocumentoWhereInput[];
    OR?: Prisma.DocumentoWhereInput[];
    NOT?: Prisma.DocumentoWhereInput | Prisma.DocumentoWhereInput[];
    id?: Prisma.IntFilter<"Documento"> | number;
    clienteId?: Prisma.IntNullableFilter<"Documento"> | number | null;
    garanteId?: Prisma.IntNullableFilter<"Documento"> | number | null;
    tipo?: Prisma.EnumTipoDocumentoFilter<"Documento"> | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFilter<"Documento"> | string;
    archivo?: Prisma.StringFilter<"Documento"> | string;
    mimeType?: Prisma.StringFilter<"Documento"> | string;
    tamano?: Prisma.IntFilter<"Documento"> | number;
    sha256?: Prisma.StringFilter<"Documento"> | string;
    observacion?: Prisma.StringNullableFilter<"Documento"> | string | null;
    subidoPorId?: Prisma.IntNullableFilter<"Documento"> | number | null;
    creadoEn?: Prisma.DateTimeFilter<"Documento"> | Date | string;
    cliente?: Prisma.XOR<Prisma.ClienteNullableScalarRelationFilter, Prisma.ClienteWhereInput> | null;
    garante?: Prisma.XOR<Prisma.GaranteNullableScalarRelationFilter, Prisma.GaranteWhereInput> | null;
    subidoPor?: Prisma.XOR<Prisma.UsuarioNullableScalarRelationFilter, Prisma.UsuarioWhereInput> | null;
};
export type DocumentoOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    clienteId?: Prisma.SortOrderInput | Prisma.SortOrder;
    garanteId?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    nombreOriginal?: Prisma.SortOrder;
    archivo?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    tamano?: Prisma.SortOrder;
    sha256?: Prisma.SortOrder;
    observacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    subidoPorId?: Prisma.SortOrderInput | Prisma.SortOrder;
    creadoEn?: Prisma.SortOrder;
    cliente?: Prisma.ClienteOrderByWithRelationInput;
    garante?: Prisma.GaranteOrderByWithRelationInput;
    subidoPor?: Prisma.UsuarioOrderByWithRelationInput;
};
export type DocumentoWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    archivo?: string;
    AND?: Prisma.DocumentoWhereInput | Prisma.DocumentoWhereInput[];
    OR?: Prisma.DocumentoWhereInput[];
    NOT?: Prisma.DocumentoWhereInput | Prisma.DocumentoWhereInput[];
    clienteId?: Prisma.IntNullableFilter<"Documento"> | number | null;
    garanteId?: Prisma.IntNullableFilter<"Documento"> | number | null;
    tipo?: Prisma.EnumTipoDocumentoFilter<"Documento"> | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFilter<"Documento"> | string;
    mimeType?: Prisma.StringFilter<"Documento"> | string;
    tamano?: Prisma.IntFilter<"Documento"> | number;
    sha256?: Prisma.StringFilter<"Documento"> | string;
    observacion?: Prisma.StringNullableFilter<"Documento"> | string | null;
    subidoPorId?: Prisma.IntNullableFilter<"Documento"> | number | null;
    creadoEn?: Prisma.DateTimeFilter<"Documento"> | Date | string;
    cliente?: Prisma.XOR<Prisma.ClienteNullableScalarRelationFilter, Prisma.ClienteWhereInput> | null;
    garante?: Prisma.XOR<Prisma.GaranteNullableScalarRelationFilter, Prisma.GaranteWhereInput> | null;
    subidoPor?: Prisma.XOR<Prisma.UsuarioNullableScalarRelationFilter, Prisma.UsuarioWhereInput> | null;
}, "id" | "archivo">;
export type DocumentoOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    clienteId?: Prisma.SortOrderInput | Prisma.SortOrder;
    garanteId?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    nombreOriginal?: Prisma.SortOrder;
    archivo?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    tamano?: Prisma.SortOrder;
    sha256?: Prisma.SortOrder;
    observacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    subidoPorId?: Prisma.SortOrderInput | Prisma.SortOrder;
    creadoEn?: Prisma.SortOrder;
    _count?: Prisma.DocumentoCountOrderByAggregateInput;
    _avg?: Prisma.DocumentoAvgOrderByAggregateInput;
    _max?: Prisma.DocumentoMaxOrderByAggregateInput;
    _min?: Prisma.DocumentoMinOrderByAggregateInput;
    _sum?: Prisma.DocumentoSumOrderByAggregateInput;
};
export type DocumentoScalarWhereWithAggregatesInput = {
    AND?: Prisma.DocumentoScalarWhereWithAggregatesInput | Prisma.DocumentoScalarWhereWithAggregatesInput[];
    OR?: Prisma.DocumentoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DocumentoScalarWhereWithAggregatesInput | Prisma.DocumentoScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Documento"> | number;
    clienteId?: Prisma.IntNullableWithAggregatesFilter<"Documento"> | number | null;
    garanteId?: Prisma.IntNullableWithAggregatesFilter<"Documento"> | number | null;
    tipo?: Prisma.EnumTipoDocumentoWithAggregatesFilter<"Documento"> | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringWithAggregatesFilter<"Documento"> | string;
    archivo?: Prisma.StringWithAggregatesFilter<"Documento"> | string;
    mimeType?: Prisma.StringWithAggregatesFilter<"Documento"> | string;
    tamano?: Prisma.IntWithAggregatesFilter<"Documento"> | number;
    sha256?: Prisma.StringWithAggregatesFilter<"Documento"> | string;
    observacion?: Prisma.StringNullableWithAggregatesFilter<"Documento"> | string | null;
    subidoPorId?: Prisma.IntNullableWithAggregatesFilter<"Documento"> | number | null;
    creadoEn?: Prisma.DateTimeWithAggregatesFilter<"Documento"> | Date | string;
};
export type DocumentoCreateInput = {
    tipo: $Enums.TipoDocumento;
    nombreOriginal: string;
    archivo: string;
    mimeType: string;
    tamano: number;
    sha256: string;
    observacion?: string | null;
    creadoEn?: Date | string;
    cliente?: Prisma.ClienteCreateNestedOneWithoutDocumentosInput;
    garante?: Prisma.GaranteCreateNestedOneWithoutDocumentosInput;
    subidoPor?: Prisma.UsuarioCreateNestedOneWithoutDocumentosSubidosInput;
};
export type DocumentoUncheckedCreateInput = {
    id?: number;
    clienteId?: number | null;
    garanteId?: number | null;
    tipo: $Enums.TipoDocumento;
    nombreOriginal: string;
    archivo: string;
    mimeType: string;
    tamano: number;
    sha256: string;
    observacion?: string | null;
    subidoPorId?: number | null;
    creadoEn?: Date | string;
};
export type DocumentoUpdateInput = {
    tipo?: Prisma.EnumTipoDocumentoFieldUpdateOperationsInput | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFieldUpdateOperationsInput | string;
    archivo?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    tamano?: Prisma.IntFieldUpdateOperationsInput | number;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
    observacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creadoEn?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    cliente?: Prisma.ClienteUpdateOneWithoutDocumentosNestedInput;
    garante?: Prisma.GaranteUpdateOneWithoutDocumentosNestedInput;
    subidoPor?: Prisma.UsuarioUpdateOneWithoutDocumentosSubidosNestedInput;
};
export type DocumentoUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    clienteId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    garanteId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo?: Prisma.EnumTipoDocumentoFieldUpdateOperationsInput | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFieldUpdateOperationsInput | string;
    archivo?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    tamano?: Prisma.IntFieldUpdateOperationsInput | number;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
    observacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subidoPorId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    creadoEn?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocumentoCreateManyInput = {
    id?: number;
    clienteId?: number | null;
    garanteId?: number | null;
    tipo: $Enums.TipoDocumento;
    nombreOriginal: string;
    archivo: string;
    mimeType: string;
    tamano: number;
    sha256: string;
    observacion?: string | null;
    subidoPorId?: number | null;
    creadoEn?: Date | string;
};
export type DocumentoUpdateManyMutationInput = {
    tipo?: Prisma.EnumTipoDocumentoFieldUpdateOperationsInput | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFieldUpdateOperationsInput | string;
    archivo?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    tamano?: Prisma.IntFieldUpdateOperationsInput | number;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
    observacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creadoEn?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocumentoUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    clienteId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    garanteId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo?: Prisma.EnumTipoDocumentoFieldUpdateOperationsInput | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFieldUpdateOperationsInput | string;
    archivo?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    tamano?: Prisma.IntFieldUpdateOperationsInput | number;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
    observacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subidoPorId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    creadoEn?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocumentoListRelationFilter = {
    every?: Prisma.DocumentoWhereInput;
    some?: Prisma.DocumentoWhereInput;
    none?: Prisma.DocumentoWhereInput;
};
export type DocumentoOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DocumentoCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    clienteId?: Prisma.SortOrder;
    garanteId?: Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    nombreOriginal?: Prisma.SortOrder;
    archivo?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    tamano?: Prisma.SortOrder;
    sha256?: Prisma.SortOrder;
    observacion?: Prisma.SortOrder;
    subidoPorId?: Prisma.SortOrder;
    creadoEn?: Prisma.SortOrder;
};
export type DocumentoAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    clienteId?: Prisma.SortOrder;
    garanteId?: Prisma.SortOrder;
    tamano?: Prisma.SortOrder;
    subidoPorId?: Prisma.SortOrder;
};
export type DocumentoMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    clienteId?: Prisma.SortOrder;
    garanteId?: Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    nombreOriginal?: Prisma.SortOrder;
    archivo?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    tamano?: Prisma.SortOrder;
    sha256?: Prisma.SortOrder;
    observacion?: Prisma.SortOrder;
    subidoPorId?: Prisma.SortOrder;
    creadoEn?: Prisma.SortOrder;
};
export type DocumentoMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    clienteId?: Prisma.SortOrder;
    garanteId?: Prisma.SortOrder;
    tipo?: Prisma.SortOrder;
    nombreOriginal?: Prisma.SortOrder;
    archivo?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    tamano?: Prisma.SortOrder;
    sha256?: Prisma.SortOrder;
    observacion?: Prisma.SortOrder;
    subidoPorId?: Prisma.SortOrder;
    creadoEn?: Prisma.SortOrder;
};
export type DocumentoSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    clienteId?: Prisma.SortOrder;
    garanteId?: Prisma.SortOrder;
    tamano?: Prisma.SortOrder;
    subidoPorId?: Prisma.SortOrder;
};
export type DocumentoCreateNestedManyWithoutSubidoPorInput = {
    create?: Prisma.XOR<Prisma.DocumentoCreateWithoutSubidoPorInput, Prisma.DocumentoUncheckedCreateWithoutSubidoPorInput> | Prisma.DocumentoCreateWithoutSubidoPorInput[] | Prisma.DocumentoUncheckedCreateWithoutSubidoPorInput[];
    connectOrCreate?: Prisma.DocumentoCreateOrConnectWithoutSubidoPorInput | Prisma.DocumentoCreateOrConnectWithoutSubidoPorInput[];
    createMany?: Prisma.DocumentoCreateManySubidoPorInputEnvelope;
    connect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
};
export type DocumentoUncheckedCreateNestedManyWithoutSubidoPorInput = {
    create?: Prisma.XOR<Prisma.DocumentoCreateWithoutSubidoPorInput, Prisma.DocumentoUncheckedCreateWithoutSubidoPorInput> | Prisma.DocumentoCreateWithoutSubidoPorInput[] | Prisma.DocumentoUncheckedCreateWithoutSubidoPorInput[];
    connectOrCreate?: Prisma.DocumentoCreateOrConnectWithoutSubidoPorInput | Prisma.DocumentoCreateOrConnectWithoutSubidoPorInput[];
    createMany?: Prisma.DocumentoCreateManySubidoPorInputEnvelope;
    connect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
};
export type DocumentoUpdateManyWithoutSubidoPorNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentoCreateWithoutSubidoPorInput, Prisma.DocumentoUncheckedCreateWithoutSubidoPorInput> | Prisma.DocumentoCreateWithoutSubidoPorInput[] | Prisma.DocumentoUncheckedCreateWithoutSubidoPorInput[];
    connectOrCreate?: Prisma.DocumentoCreateOrConnectWithoutSubidoPorInput | Prisma.DocumentoCreateOrConnectWithoutSubidoPorInput[];
    upsert?: Prisma.DocumentoUpsertWithWhereUniqueWithoutSubidoPorInput | Prisma.DocumentoUpsertWithWhereUniqueWithoutSubidoPorInput[];
    createMany?: Prisma.DocumentoCreateManySubidoPorInputEnvelope;
    set?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    disconnect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    delete?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    connect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    update?: Prisma.DocumentoUpdateWithWhereUniqueWithoutSubidoPorInput | Prisma.DocumentoUpdateWithWhereUniqueWithoutSubidoPorInput[];
    updateMany?: Prisma.DocumentoUpdateManyWithWhereWithoutSubidoPorInput | Prisma.DocumentoUpdateManyWithWhereWithoutSubidoPorInput[];
    deleteMany?: Prisma.DocumentoScalarWhereInput | Prisma.DocumentoScalarWhereInput[];
};
export type DocumentoUncheckedUpdateManyWithoutSubidoPorNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentoCreateWithoutSubidoPorInput, Prisma.DocumentoUncheckedCreateWithoutSubidoPorInput> | Prisma.DocumentoCreateWithoutSubidoPorInput[] | Prisma.DocumentoUncheckedCreateWithoutSubidoPorInput[];
    connectOrCreate?: Prisma.DocumentoCreateOrConnectWithoutSubidoPorInput | Prisma.DocumentoCreateOrConnectWithoutSubidoPorInput[];
    upsert?: Prisma.DocumentoUpsertWithWhereUniqueWithoutSubidoPorInput | Prisma.DocumentoUpsertWithWhereUniqueWithoutSubidoPorInput[];
    createMany?: Prisma.DocumentoCreateManySubidoPorInputEnvelope;
    set?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    disconnect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    delete?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    connect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    update?: Prisma.DocumentoUpdateWithWhereUniqueWithoutSubidoPorInput | Prisma.DocumentoUpdateWithWhereUniqueWithoutSubidoPorInput[];
    updateMany?: Prisma.DocumentoUpdateManyWithWhereWithoutSubidoPorInput | Prisma.DocumentoUpdateManyWithWhereWithoutSubidoPorInput[];
    deleteMany?: Prisma.DocumentoScalarWhereInput | Prisma.DocumentoScalarWhereInput[];
};
export type DocumentoCreateNestedManyWithoutClienteInput = {
    create?: Prisma.XOR<Prisma.DocumentoCreateWithoutClienteInput, Prisma.DocumentoUncheckedCreateWithoutClienteInput> | Prisma.DocumentoCreateWithoutClienteInput[] | Prisma.DocumentoUncheckedCreateWithoutClienteInput[];
    connectOrCreate?: Prisma.DocumentoCreateOrConnectWithoutClienteInput | Prisma.DocumentoCreateOrConnectWithoutClienteInput[];
    createMany?: Prisma.DocumentoCreateManyClienteInputEnvelope;
    connect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
};
export type DocumentoUncheckedCreateNestedManyWithoutClienteInput = {
    create?: Prisma.XOR<Prisma.DocumentoCreateWithoutClienteInput, Prisma.DocumentoUncheckedCreateWithoutClienteInput> | Prisma.DocumentoCreateWithoutClienteInput[] | Prisma.DocumentoUncheckedCreateWithoutClienteInput[];
    connectOrCreate?: Prisma.DocumentoCreateOrConnectWithoutClienteInput | Prisma.DocumentoCreateOrConnectWithoutClienteInput[];
    createMany?: Prisma.DocumentoCreateManyClienteInputEnvelope;
    connect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
};
export type DocumentoUpdateManyWithoutClienteNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentoCreateWithoutClienteInput, Prisma.DocumentoUncheckedCreateWithoutClienteInput> | Prisma.DocumentoCreateWithoutClienteInput[] | Prisma.DocumentoUncheckedCreateWithoutClienteInput[];
    connectOrCreate?: Prisma.DocumentoCreateOrConnectWithoutClienteInput | Prisma.DocumentoCreateOrConnectWithoutClienteInput[];
    upsert?: Prisma.DocumentoUpsertWithWhereUniqueWithoutClienteInput | Prisma.DocumentoUpsertWithWhereUniqueWithoutClienteInput[];
    createMany?: Prisma.DocumentoCreateManyClienteInputEnvelope;
    set?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    disconnect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    delete?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    connect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    update?: Prisma.DocumentoUpdateWithWhereUniqueWithoutClienteInput | Prisma.DocumentoUpdateWithWhereUniqueWithoutClienteInput[];
    updateMany?: Prisma.DocumentoUpdateManyWithWhereWithoutClienteInput | Prisma.DocumentoUpdateManyWithWhereWithoutClienteInput[];
    deleteMany?: Prisma.DocumentoScalarWhereInput | Prisma.DocumentoScalarWhereInput[];
};
export type DocumentoUncheckedUpdateManyWithoutClienteNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentoCreateWithoutClienteInput, Prisma.DocumentoUncheckedCreateWithoutClienteInput> | Prisma.DocumentoCreateWithoutClienteInput[] | Prisma.DocumentoUncheckedCreateWithoutClienteInput[];
    connectOrCreate?: Prisma.DocumentoCreateOrConnectWithoutClienteInput | Prisma.DocumentoCreateOrConnectWithoutClienteInput[];
    upsert?: Prisma.DocumentoUpsertWithWhereUniqueWithoutClienteInput | Prisma.DocumentoUpsertWithWhereUniqueWithoutClienteInput[];
    createMany?: Prisma.DocumentoCreateManyClienteInputEnvelope;
    set?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    disconnect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    delete?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    connect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    update?: Prisma.DocumentoUpdateWithWhereUniqueWithoutClienteInput | Prisma.DocumentoUpdateWithWhereUniqueWithoutClienteInput[];
    updateMany?: Prisma.DocumentoUpdateManyWithWhereWithoutClienteInput | Prisma.DocumentoUpdateManyWithWhereWithoutClienteInput[];
    deleteMany?: Prisma.DocumentoScalarWhereInput | Prisma.DocumentoScalarWhereInput[];
};
export type DocumentoCreateNestedManyWithoutGaranteInput = {
    create?: Prisma.XOR<Prisma.DocumentoCreateWithoutGaranteInput, Prisma.DocumentoUncheckedCreateWithoutGaranteInput> | Prisma.DocumentoCreateWithoutGaranteInput[] | Prisma.DocumentoUncheckedCreateWithoutGaranteInput[];
    connectOrCreate?: Prisma.DocumentoCreateOrConnectWithoutGaranteInput | Prisma.DocumentoCreateOrConnectWithoutGaranteInput[];
    createMany?: Prisma.DocumentoCreateManyGaranteInputEnvelope;
    connect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
};
export type DocumentoUncheckedCreateNestedManyWithoutGaranteInput = {
    create?: Prisma.XOR<Prisma.DocumentoCreateWithoutGaranteInput, Prisma.DocumentoUncheckedCreateWithoutGaranteInput> | Prisma.DocumentoCreateWithoutGaranteInput[] | Prisma.DocumentoUncheckedCreateWithoutGaranteInput[];
    connectOrCreate?: Prisma.DocumentoCreateOrConnectWithoutGaranteInput | Prisma.DocumentoCreateOrConnectWithoutGaranteInput[];
    createMany?: Prisma.DocumentoCreateManyGaranteInputEnvelope;
    connect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
};
export type DocumentoUpdateManyWithoutGaranteNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentoCreateWithoutGaranteInput, Prisma.DocumentoUncheckedCreateWithoutGaranteInput> | Prisma.DocumentoCreateWithoutGaranteInput[] | Prisma.DocumentoUncheckedCreateWithoutGaranteInput[];
    connectOrCreate?: Prisma.DocumentoCreateOrConnectWithoutGaranteInput | Prisma.DocumentoCreateOrConnectWithoutGaranteInput[];
    upsert?: Prisma.DocumentoUpsertWithWhereUniqueWithoutGaranteInput | Prisma.DocumentoUpsertWithWhereUniqueWithoutGaranteInput[];
    createMany?: Prisma.DocumentoCreateManyGaranteInputEnvelope;
    set?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    disconnect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    delete?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    connect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    update?: Prisma.DocumentoUpdateWithWhereUniqueWithoutGaranteInput | Prisma.DocumentoUpdateWithWhereUniqueWithoutGaranteInput[];
    updateMany?: Prisma.DocumentoUpdateManyWithWhereWithoutGaranteInput | Prisma.DocumentoUpdateManyWithWhereWithoutGaranteInput[];
    deleteMany?: Prisma.DocumentoScalarWhereInput | Prisma.DocumentoScalarWhereInput[];
};
export type DocumentoUncheckedUpdateManyWithoutGaranteNestedInput = {
    create?: Prisma.XOR<Prisma.DocumentoCreateWithoutGaranteInput, Prisma.DocumentoUncheckedCreateWithoutGaranteInput> | Prisma.DocumentoCreateWithoutGaranteInput[] | Prisma.DocumentoUncheckedCreateWithoutGaranteInput[];
    connectOrCreate?: Prisma.DocumentoCreateOrConnectWithoutGaranteInput | Prisma.DocumentoCreateOrConnectWithoutGaranteInput[];
    upsert?: Prisma.DocumentoUpsertWithWhereUniqueWithoutGaranteInput | Prisma.DocumentoUpsertWithWhereUniqueWithoutGaranteInput[];
    createMany?: Prisma.DocumentoCreateManyGaranteInputEnvelope;
    set?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    disconnect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    delete?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    connect?: Prisma.DocumentoWhereUniqueInput | Prisma.DocumentoWhereUniqueInput[];
    update?: Prisma.DocumentoUpdateWithWhereUniqueWithoutGaranteInput | Prisma.DocumentoUpdateWithWhereUniqueWithoutGaranteInput[];
    updateMany?: Prisma.DocumentoUpdateManyWithWhereWithoutGaranteInput | Prisma.DocumentoUpdateManyWithWhereWithoutGaranteInput[];
    deleteMany?: Prisma.DocumentoScalarWhereInput | Prisma.DocumentoScalarWhereInput[];
};
export type EnumTipoDocumentoFieldUpdateOperationsInput = {
    set?: $Enums.TipoDocumento;
};
export type DocumentoCreateWithoutSubidoPorInput = {
    tipo: $Enums.TipoDocumento;
    nombreOriginal: string;
    archivo: string;
    mimeType: string;
    tamano: number;
    sha256: string;
    observacion?: string | null;
    creadoEn?: Date | string;
    cliente?: Prisma.ClienteCreateNestedOneWithoutDocumentosInput;
    garante?: Prisma.GaranteCreateNestedOneWithoutDocumentosInput;
};
export type DocumentoUncheckedCreateWithoutSubidoPorInput = {
    id?: number;
    clienteId?: number | null;
    garanteId?: number | null;
    tipo: $Enums.TipoDocumento;
    nombreOriginal: string;
    archivo: string;
    mimeType: string;
    tamano: number;
    sha256: string;
    observacion?: string | null;
    creadoEn?: Date | string;
};
export type DocumentoCreateOrConnectWithoutSubidoPorInput = {
    where: Prisma.DocumentoWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocumentoCreateWithoutSubidoPorInput, Prisma.DocumentoUncheckedCreateWithoutSubidoPorInput>;
};
export type DocumentoCreateManySubidoPorInputEnvelope = {
    data: Prisma.DocumentoCreateManySubidoPorInput | Prisma.DocumentoCreateManySubidoPorInput[];
    skipDuplicates?: boolean;
};
export type DocumentoUpsertWithWhereUniqueWithoutSubidoPorInput = {
    where: Prisma.DocumentoWhereUniqueInput;
    update: Prisma.XOR<Prisma.DocumentoUpdateWithoutSubidoPorInput, Prisma.DocumentoUncheckedUpdateWithoutSubidoPorInput>;
    create: Prisma.XOR<Prisma.DocumentoCreateWithoutSubidoPorInput, Prisma.DocumentoUncheckedCreateWithoutSubidoPorInput>;
};
export type DocumentoUpdateWithWhereUniqueWithoutSubidoPorInput = {
    where: Prisma.DocumentoWhereUniqueInput;
    data: Prisma.XOR<Prisma.DocumentoUpdateWithoutSubidoPorInput, Prisma.DocumentoUncheckedUpdateWithoutSubidoPorInput>;
};
export type DocumentoUpdateManyWithWhereWithoutSubidoPorInput = {
    where: Prisma.DocumentoScalarWhereInput;
    data: Prisma.XOR<Prisma.DocumentoUpdateManyMutationInput, Prisma.DocumentoUncheckedUpdateManyWithoutSubidoPorInput>;
};
export type DocumentoScalarWhereInput = {
    AND?: Prisma.DocumentoScalarWhereInput | Prisma.DocumentoScalarWhereInput[];
    OR?: Prisma.DocumentoScalarWhereInput[];
    NOT?: Prisma.DocumentoScalarWhereInput | Prisma.DocumentoScalarWhereInput[];
    id?: Prisma.IntFilter<"Documento"> | number;
    clienteId?: Prisma.IntNullableFilter<"Documento"> | number | null;
    garanteId?: Prisma.IntNullableFilter<"Documento"> | number | null;
    tipo?: Prisma.EnumTipoDocumentoFilter<"Documento"> | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFilter<"Documento"> | string;
    archivo?: Prisma.StringFilter<"Documento"> | string;
    mimeType?: Prisma.StringFilter<"Documento"> | string;
    tamano?: Prisma.IntFilter<"Documento"> | number;
    sha256?: Prisma.StringFilter<"Documento"> | string;
    observacion?: Prisma.StringNullableFilter<"Documento"> | string | null;
    subidoPorId?: Prisma.IntNullableFilter<"Documento"> | number | null;
    creadoEn?: Prisma.DateTimeFilter<"Documento"> | Date | string;
};
export type DocumentoCreateWithoutClienteInput = {
    tipo: $Enums.TipoDocumento;
    nombreOriginal: string;
    archivo: string;
    mimeType: string;
    tamano: number;
    sha256: string;
    observacion?: string | null;
    creadoEn?: Date | string;
    garante?: Prisma.GaranteCreateNestedOneWithoutDocumentosInput;
    subidoPor?: Prisma.UsuarioCreateNestedOneWithoutDocumentosSubidosInput;
};
export type DocumentoUncheckedCreateWithoutClienteInput = {
    id?: number;
    garanteId?: number | null;
    tipo: $Enums.TipoDocumento;
    nombreOriginal: string;
    archivo: string;
    mimeType: string;
    tamano: number;
    sha256: string;
    observacion?: string | null;
    subidoPorId?: number | null;
    creadoEn?: Date | string;
};
export type DocumentoCreateOrConnectWithoutClienteInput = {
    where: Prisma.DocumentoWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocumentoCreateWithoutClienteInput, Prisma.DocumentoUncheckedCreateWithoutClienteInput>;
};
export type DocumentoCreateManyClienteInputEnvelope = {
    data: Prisma.DocumentoCreateManyClienteInput | Prisma.DocumentoCreateManyClienteInput[];
    skipDuplicates?: boolean;
};
export type DocumentoUpsertWithWhereUniqueWithoutClienteInput = {
    where: Prisma.DocumentoWhereUniqueInput;
    update: Prisma.XOR<Prisma.DocumentoUpdateWithoutClienteInput, Prisma.DocumentoUncheckedUpdateWithoutClienteInput>;
    create: Prisma.XOR<Prisma.DocumentoCreateWithoutClienteInput, Prisma.DocumentoUncheckedCreateWithoutClienteInput>;
};
export type DocumentoUpdateWithWhereUniqueWithoutClienteInput = {
    where: Prisma.DocumentoWhereUniqueInput;
    data: Prisma.XOR<Prisma.DocumentoUpdateWithoutClienteInput, Prisma.DocumentoUncheckedUpdateWithoutClienteInput>;
};
export type DocumentoUpdateManyWithWhereWithoutClienteInput = {
    where: Prisma.DocumentoScalarWhereInput;
    data: Prisma.XOR<Prisma.DocumentoUpdateManyMutationInput, Prisma.DocumentoUncheckedUpdateManyWithoutClienteInput>;
};
export type DocumentoCreateWithoutGaranteInput = {
    tipo: $Enums.TipoDocumento;
    nombreOriginal: string;
    archivo: string;
    mimeType: string;
    tamano: number;
    sha256: string;
    observacion?: string | null;
    creadoEn?: Date | string;
    cliente?: Prisma.ClienteCreateNestedOneWithoutDocumentosInput;
    subidoPor?: Prisma.UsuarioCreateNestedOneWithoutDocumentosSubidosInput;
};
export type DocumentoUncheckedCreateWithoutGaranteInput = {
    id?: number;
    clienteId?: number | null;
    tipo: $Enums.TipoDocumento;
    nombreOriginal: string;
    archivo: string;
    mimeType: string;
    tamano: number;
    sha256: string;
    observacion?: string | null;
    subidoPorId?: number | null;
    creadoEn?: Date | string;
};
export type DocumentoCreateOrConnectWithoutGaranteInput = {
    where: Prisma.DocumentoWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocumentoCreateWithoutGaranteInput, Prisma.DocumentoUncheckedCreateWithoutGaranteInput>;
};
export type DocumentoCreateManyGaranteInputEnvelope = {
    data: Prisma.DocumentoCreateManyGaranteInput | Prisma.DocumentoCreateManyGaranteInput[];
    skipDuplicates?: boolean;
};
export type DocumentoUpsertWithWhereUniqueWithoutGaranteInput = {
    where: Prisma.DocumentoWhereUniqueInput;
    update: Prisma.XOR<Prisma.DocumentoUpdateWithoutGaranteInput, Prisma.DocumentoUncheckedUpdateWithoutGaranteInput>;
    create: Prisma.XOR<Prisma.DocumentoCreateWithoutGaranteInput, Prisma.DocumentoUncheckedCreateWithoutGaranteInput>;
};
export type DocumentoUpdateWithWhereUniqueWithoutGaranteInput = {
    where: Prisma.DocumentoWhereUniqueInput;
    data: Prisma.XOR<Prisma.DocumentoUpdateWithoutGaranteInput, Prisma.DocumentoUncheckedUpdateWithoutGaranteInput>;
};
export type DocumentoUpdateManyWithWhereWithoutGaranteInput = {
    where: Prisma.DocumentoScalarWhereInput;
    data: Prisma.XOR<Prisma.DocumentoUpdateManyMutationInput, Prisma.DocumentoUncheckedUpdateManyWithoutGaranteInput>;
};
export type DocumentoCreateManySubidoPorInput = {
    id?: number;
    clienteId?: number | null;
    garanteId?: number | null;
    tipo: $Enums.TipoDocumento;
    nombreOriginal: string;
    archivo: string;
    mimeType: string;
    tamano: number;
    sha256: string;
    observacion?: string | null;
    creadoEn?: Date | string;
};
export type DocumentoUpdateWithoutSubidoPorInput = {
    tipo?: Prisma.EnumTipoDocumentoFieldUpdateOperationsInput | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFieldUpdateOperationsInput | string;
    archivo?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    tamano?: Prisma.IntFieldUpdateOperationsInput | number;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
    observacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creadoEn?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    cliente?: Prisma.ClienteUpdateOneWithoutDocumentosNestedInput;
    garante?: Prisma.GaranteUpdateOneWithoutDocumentosNestedInput;
};
export type DocumentoUncheckedUpdateWithoutSubidoPorInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    clienteId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    garanteId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo?: Prisma.EnumTipoDocumentoFieldUpdateOperationsInput | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFieldUpdateOperationsInput | string;
    archivo?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    tamano?: Prisma.IntFieldUpdateOperationsInput | number;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
    observacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creadoEn?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocumentoUncheckedUpdateManyWithoutSubidoPorInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    clienteId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    garanteId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo?: Prisma.EnumTipoDocumentoFieldUpdateOperationsInput | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFieldUpdateOperationsInput | string;
    archivo?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    tamano?: Prisma.IntFieldUpdateOperationsInput | number;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
    observacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creadoEn?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocumentoCreateManyClienteInput = {
    id?: number;
    garanteId?: number | null;
    tipo: $Enums.TipoDocumento;
    nombreOriginal: string;
    archivo: string;
    mimeType: string;
    tamano: number;
    sha256: string;
    observacion?: string | null;
    subidoPorId?: number | null;
    creadoEn?: Date | string;
};
export type DocumentoUpdateWithoutClienteInput = {
    tipo?: Prisma.EnumTipoDocumentoFieldUpdateOperationsInput | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFieldUpdateOperationsInput | string;
    archivo?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    tamano?: Prisma.IntFieldUpdateOperationsInput | number;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
    observacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creadoEn?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    garante?: Prisma.GaranteUpdateOneWithoutDocumentosNestedInput;
    subidoPor?: Prisma.UsuarioUpdateOneWithoutDocumentosSubidosNestedInput;
};
export type DocumentoUncheckedUpdateWithoutClienteInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    garanteId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo?: Prisma.EnumTipoDocumentoFieldUpdateOperationsInput | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFieldUpdateOperationsInput | string;
    archivo?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    tamano?: Prisma.IntFieldUpdateOperationsInput | number;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
    observacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subidoPorId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    creadoEn?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocumentoUncheckedUpdateManyWithoutClienteInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    garanteId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo?: Prisma.EnumTipoDocumentoFieldUpdateOperationsInput | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFieldUpdateOperationsInput | string;
    archivo?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    tamano?: Prisma.IntFieldUpdateOperationsInput | number;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
    observacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subidoPorId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    creadoEn?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocumentoCreateManyGaranteInput = {
    id?: number;
    clienteId?: number | null;
    tipo: $Enums.TipoDocumento;
    nombreOriginal: string;
    archivo: string;
    mimeType: string;
    tamano: number;
    sha256: string;
    observacion?: string | null;
    subidoPorId?: number | null;
    creadoEn?: Date | string;
};
export type DocumentoUpdateWithoutGaranteInput = {
    tipo?: Prisma.EnumTipoDocumentoFieldUpdateOperationsInput | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFieldUpdateOperationsInput | string;
    archivo?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    tamano?: Prisma.IntFieldUpdateOperationsInput | number;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
    observacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    creadoEn?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    cliente?: Prisma.ClienteUpdateOneWithoutDocumentosNestedInput;
    subidoPor?: Prisma.UsuarioUpdateOneWithoutDocumentosSubidosNestedInput;
};
export type DocumentoUncheckedUpdateWithoutGaranteInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    clienteId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo?: Prisma.EnumTipoDocumentoFieldUpdateOperationsInput | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFieldUpdateOperationsInput | string;
    archivo?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    tamano?: Prisma.IntFieldUpdateOperationsInput | number;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
    observacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subidoPorId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    creadoEn?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocumentoUncheckedUpdateManyWithoutGaranteInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    clienteId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo?: Prisma.EnumTipoDocumentoFieldUpdateOperationsInput | $Enums.TipoDocumento;
    nombreOriginal?: Prisma.StringFieldUpdateOperationsInput | string;
    archivo?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    tamano?: Prisma.IntFieldUpdateOperationsInput | number;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
    observacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subidoPorId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    creadoEn?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocumentoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    clienteId?: boolean;
    garanteId?: boolean;
    tipo?: boolean;
    nombreOriginal?: boolean;
    archivo?: boolean;
    mimeType?: boolean;
    tamano?: boolean;
    sha256?: boolean;
    observacion?: boolean;
    subidoPorId?: boolean;
    creadoEn?: boolean;
    cliente?: boolean | Prisma.Documento$clienteArgs<ExtArgs>;
    garante?: boolean | Prisma.Documento$garanteArgs<ExtArgs>;
    subidoPor?: boolean | Prisma.Documento$subidoPorArgs<ExtArgs>;
}, ExtArgs["result"]["documento"]>;
export type DocumentoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    clienteId?: boolean;
    garanteId?: boolean;
    tipo?: boolean;
    nombreOriginal?: boolean;
    archivo?: boolean;
    mimeType?: boolean;
    tamano?: boolean;
    sha256?: boolean;
    observacion?: boolean;
    subidoPorId?: boolean;
    creadoEn?: boolean;
    cliente?: boolean | Prisma.Documento$clienteArgs<ExtArgs>;
    garante?: boolean | Prisma.Documento$garanteArgs<ExtArgs>;
    subidoPor?: boolean | Prisma.Documento$subidoPorArgs<ExtArgs>;
}, ExtArgs["result"]["documento"]>;
export type DocumentoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    clienteId?: boolean;
    garanteId?: boolean;
    tipo?: boolean;
    nombreOriginal?: boolean;
    archivo?: boolean;
    mimeType?: boolean;
    tamano?: boolean;
    sha256?: boolean;
    observacion?: boolean;
    subidoPorId?: boolean;
    creadoEn?: boolean;
    cliente?: boolean | Prisma.Documento$clienteArgs<ExtArgs>;
    garante?: boolean | Prisma.Documento$garanteArgs<ExtArgs>;
    subidoPor?: boolean | Prisma.Documento$subidoPorArgs<ExtArgs>;
}, ExtArgs["result"]["documento"]>;
export type DocumentoSelectScalar = {
    id?: boolean;
    clienteId?: boolean;
    garanteId?: boolean;
    tipo?: boolean;
    nombreOriginal?: boolean;
    archivo?: boolean;
    mimeType?: boolean;
    tamano?: boolean;
    sha256?: boolean;
    observacion?: boolean;
    subidoPorId?: boolean;
    creadoEn?: boolean;
};
export type DocumentoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "clienteId" | "garanteId" | "tipo" | "nombreOriginal" | "archivo" | "mimeType" | "tamano" | "sha256" | "observacion" | "subidoPorId" | "creadoEn", ExtArgs["result"]["documento"]>;
export type DocumentoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cliente?: boolean | Prisma.Documento$clienteArgs<ExtArgs>;
    garante?: boolean | Prisma.Documento$garanteArgs<ExtArgs>;
    subidoPor?: boolean | Prisma.Documento$subidoPorArgs<ExtArgs>;
};
export type DocumentoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cliente?: boolean | Prisma.Documento$clienteArgs<ExtArgs>;
    garante?: boolean | Prisma.Documento$garanteArgs<ExtArgs>;
    subidoPor?: boolean | Prisma.Documento$subidoPorArgs<ExtArgs>;
};
export type DocumentoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cliente?: boolean | Prisma.Documento$clienteArgs<ExtArgs>;
    garante?: boolean | Prisma.Documento$garanteArgs<ExtArgs>;
    subidoPor?: boolean | Prisma.Documento$subidoPorArgs<ExtArgs>;
};
export type $DocumentoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Documento";
    objects: {
        cliente: Prisma.$ClientePayload<ExtArgs> | null;
        garante: Prisma.$GarantePayload<ExtArgs> | null;
        subidoPor: Prisma.$UsuarioPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        clienteId: number | null;
        garanteId: number | null;
        tipo: $Enums.TipoDocumento;
        nombreOriginal: string;
        archivo: string;
        mimeType: string;
        tamano: number;
        sha256: string;
        observacion: string | null;
        subidoPorId: number | null;
        creadoEn: Date;
    }, ExtArgs["result"]["documento"]>;
    composites: {};
};
export type DocumentoGetPayload<S extends boolean | null | undefined | DocumentoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DocumentoPayload, S>;
export type DocumentoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DocumentoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DocumentoCountAggregateInputType | true;
};
export interface DocumentoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Documento'];
        meta: {
            name: 'Documento';
        };
    };
    findUnique<T extends DocumentoFindUniqueArgs>(args: Prisma.SelectSubset<T, DocumentoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DocumentoClient<runtime.Types.Result.GetResult<Prisma.$DocumentoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends DocumentoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DocumentoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DocumentoClient<runtime.Types.Result.GetResult<Prisma.$DocumentoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends DocumentoFindFirstArgs>(args?: Prisma.SelectSubset<T, DocumentoFindFirstArgs<ExtArgs>>): Prisma.Prisma__DocumentoClient<runtime.Types.Result.GetResult<Prisma.$DocumentoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends DocumentoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DocumentoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DocumentoClient<runtime.Types.Result.GetResult<Prisma.$DocumentoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends DocumentoFindManyArgs>(args?: Prisma.SelectSubset<T, DocumentoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocumentoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends DocumentoCreateArgs>(args: Prisma.SelectSubset<T, DocumentoCreateArgs<ExtArgs>>): Prisma.Prisma__DocumentoClient<runtime.Types.Result.GetResult<Prisma.$DocumentoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends DocumentoCreateManyArgs>(args?: Prisma.SelectSubset<T, DocumentoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends DocumentoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, DocumentoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocumentoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends DocumentoDeleteArgs>(args: Prisma.SelectSubset<T, DocumentoDeleteArgs<ExtArgs>>): Prisma.Prisma__DocumentoClient<runtime.Types.Result.GetResult<Prisma.$DocumentoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends DocumentoUpdateArgs>(args: Prisma.SelectSubset<T, DocumentoUpdateArgs<ExtArgs>>): Prisma.Prisma__DocumentoClient<runtime.Types.Result.GetResult<Prisma.$DocumentoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends DocumentoDeleteManyArgs>(args?: Prisma.SelectSubset<T, DocumentoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends DocumentoUpdateManyArgs>(args: Prisma.SelectSubset<T, DocumentoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends DocumentoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, DocumentoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocumentoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends DocumentoUpsertArgs>(args: Prisma.SelectSubset<T, DocumentoUpsertArgs<ExtArgs>>): Prisma.Prisma__DocumentoClient<runtime.Types.Result.GetResult<Prisma.$DocumentoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends DocumentoCountArgs>(args?: Prisma.Subset<T, DocumentoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DocumentoCountAggregateOutputType> : number>;
    aggregate<T extends DocumentoAggregateArgs>(args: Prisma.Subset<T, DocumentoAggregateArgs>): Prisma.PrismaPromise<GetDocumentoAggregateType<T>>;
    groupBy<T extends DocumentoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DocumentoGroupByArgs['orderBy'];
    } : {
        orderBy?: DocumentoGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DocumentoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDocumentoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: DocumentoFieldRefs;
}
export interface Prisma__DocumentoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    cliente<T extends Prisma.Documento$clienteArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Documento$clienteArgs<ExtArgs>>): Prisma.Prisma__ClienteClient<runtime.Types.Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    garante<T extends Prisma.Documento$garanteArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Documento$garanteArgs<ExtArgs>>): Prisma.Prisma__GaranteClient<runtime.Types.Result.GetResult<Prisma.$GarantePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    subidoPor<T extends Prisma.Documento$subidoPorArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Documento$subidoPorArgs<ExtArgs>>): Prisma.Prisma__UsuarioClient<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface DocumentoFieldRefs {
    readonly id: Prisma.FieldRef<"Documento", 'Int'>;
    readonly clienteId: Prisma.FieldRef<"Documento", 'Int'>;
    readonly garanteId: Prisma.FieldRef<"Documento", 'Int'>;
    readonly tipo: Prisma.FieldRef<"Documento", 'TipoDocumento'>;
    readonly nombreOriginal: Prisma.FieldRef<"Documento", 'String'>;
    readonly archivo: Prisma.FieldRef<"Documento", 'String'>;
    readonly mimeType: Prisma.FieldRef<"Documento", 'String'>;
    readonly tamano: Prisma.FieldRef<"Documento", 'Int'>;
    readonly sha256: Prisma.FieldRef<"Documento", 'String'>;
    readonly observacion: Prisma.FieldRef<"Documento", 'String'>;
    readonly subidoPorId: Prisma.FieldRef<"Documento", 'Int'>;
    readonly creadoEn: Prisma.FieldRef<"Documento", 'DateTime'>;
}
export type DocumentoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentoSelect<ExtArgs> | null;
    omit?: Prisma.DocumentoOmit<ExtArgs> | null;
    include?: Prisma.DocumentoInclude<ExtArgs> | null;
    where: Prisma.DocumentoWhereUniqueInput;
};
export type DocumentoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentoSelect<ExtArgs> | null;
    omit?: Prisma.DocumentoOmit<ExtArgs> | null;
    include?: Prisma.DocumentoInclude<ExtArgs> | null;
    where: Prisma.DocumentoWhereUniqueInput;
};
export type DocumentoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentoSelect<ExtArgs> | null;
    omit?: Prisma.DocumentoOmit<ExtArgs> | null;
    include?: Prisma.DocumentoInclude<ExtArgs> | null;
    where?: Prisma.DocumentoWhereInput;
    orderBy?: Prisma.DocumentoOrderByWithRelationInput | Prisma.DocumentoOrderByWithRelationInput[];
    cursor?: Prisma.DocumentoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DocumentoScalarFieldEnum | Prisma.DocumentoScalarFieldEnum[];
};
export type DocumentoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentoSelect<ExtArgs> | null;
    omit?: Prisma.DocumentoOmit<ExtArgs> | null;
    include?: Prisma.DocumentoInclude<ExtArgs> | null;
    where?: Prisma.DocumentoWhereInput;
    orderBy?: Prisma.DocumentoOrderByWithRelationInput | Prisma.DocumentoOrderByWithRelationInput[];
    cursor?: Prisma.DocumentoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DocumentoScalarFieldEnum | Prisma.DocumentoScalarFieldEnum[];
};
export type DocumentoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentoSelect<ExtArgs> | null;
    omit?: Prisma.DocumentoOmit<ExtArgs> | null;
    include?: Prisma.DocumentoInclude<ExtArgs> | null;
    where?: Prisma.DocumentoWhereInput;
    orderBy?: Prisma.DocumentoOrderByWithRelationInput | Prisma.DocumentoOrderByWithRelationInput[];
    cursor?: Prisma.DocumentoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DocumentoScalarFieldEnum | Prisma.DocumentoScalarFieldEnum[];
};
export type DocumentoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentoSelect<ExtArgs> | null;
    omit?: Prisma.DocumentoOmit<ExtArgs> | null;
    include?: Prisma.DocumentoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DocumentoCreateInput, Prisma.DocumentoUncheckedCreateInput>;
};
export type DocumentoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.DocumentoCreateManyInput | Prisma.DocumentoCreateManyInput[];
    skipDuplicates?: boolean;
};
export type DocumentoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentoSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DocumentoOmit<ExtArgs> | null;
    data: Prisma.DocumentoCreateManyInput | Prisma.DocumentoCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.DocumentoIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type DocumentoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentoSelect<ExtArgs> | null;
    omit?: Prisma.DocumentoOmit<ExtArgs> | null;
    include?: Prisma.DocumentoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DocumentoUpdateInput, Prisma.DocumentoUncheckedUpdateInput>;
    where: Prisma.DocumentoWhereUniqueInput;
};
export type DocumentoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.DocumentoUpdateManyMutationInput, Prisma.DocumentoUncheckedUpdateManyInput>;
    where?: Prisma.DocumentoWhereInput;
    limit?: number;
};
export type DocumentoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentoSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DocumentoOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DocumentoUpdateManyMutationInput, Prisma.DocumentoUncheckedUpdateManyInput>;
    where?: Prisma.DocumentoWhereInput;
    limit?: number;
    include?: Prisma.DocumentoIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type DocumentoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentoSelect<ExtArgs> | null;
    omit?: Prisma.DocumentoOmit<ExtArgs> | null;
    include?: Prisma.DocumentoInclude<ExtArgs> | null;
    where: Prisma.DocumentoWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocumentoCreateInput, Prisma.DocumentoUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.DocumentoUpdateInput, Prisma.DocumentoUncheckedUpdateInput>;
};
export type DocumentoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentoSelect<ExtArgs> | null;
    omit?: Prisma.DocumentoOmit<ExtArgs> | null;
    include?: Prisma.DocumentoInclude<ExtArgs> | null;
    where: Prisma.DocumentoWhereUniqueInput;
};
export type DocumentoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DocumentoWhereInput;
    limit?: number;
};
export type Documento$clienteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClienteSelect<ExtArgs> | null;
    omit?: Prisma.ClienteOmit<ExtArgs> | null;
    include?: Prisma.ClienteInclude<ExtArgs> | null;
    where?: Prisma.ClienteWhereInput;
};
export type Documento$garanteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GaranteSelect<ExtArgs> | null;
    omit?: Prisma.GaranteOmit<ExtArgs> | null;
    include?: Prisma.GaranteInclude<ExtArgs> | null;
    where?: Prisma.GaranteWhereInput;
};
export type Documento$subidoPorArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UsuarioSelect<ExtArgs> | null;
    omit?: Prisma.UsuarioOmit<ExtArgs> | null;
    include?: Prisma.UsuarioInclude<ExtArgs> | null;
    where?: Prisma.UsuarioWhereInput;
};
export type DocumentoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DocumentoSelect<ExtArgs> | null;
    omit?: Prisma.DocumentoOmit<ExtArgs> | null;
    include?: Prisma.DocumentoInclude<ExtArgs> | null;
};
