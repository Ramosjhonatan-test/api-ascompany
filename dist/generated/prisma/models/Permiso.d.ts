import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PermisoModel = runtime.Types.Result.DefaultSelection<Prisma.$PermisoPayload>;
export type AggregatePermiso = {
    _count: PermisoCountAggregateOutputType | null;
    _avg: PermisoAvgAggregateOutputType | null;
    _sum: PermisoSumAggregateOutputType | null;
    _min: PermisoMinAggregateOutputType | null;
    _max: PermisoMaxAggregateOutputType | null;
};
export type PermisoAvgAggregateOutputType = {
    id: number | null;
};
export type PermisoSumAggregateOutputType = {
    id: number | null;
};
export type PermisoMinAggregateOutputType = {
    id: number | null;
    codigo: string | null;
    modulo: string | null;
    descripcion: string | null;
};
export type PermisoMaxAggregateOutputType = {
    id: number | null;
    codigo: string | null;
    modulo: string | null;
    descripcion: string | null;
};
export type PermisoCountAggregateOutputType = {
    id: number;
    codigo: number;
    modulo: number;
    descripcion: number;
    _all: number;
};
export type PermisoAvgAggregateInputType = {
    id?: true;
};
export type PermisoSumAggregateInputType = {
    id?: true;
};
export type PermisoMinAggregateInputType = {
    id?: true;
    codigo?: true;
    modulo?: true;
    descripcion?: true;
};
export type PermisoMaxAggregateInputType = {
    id?: true;
    codigo?: true;
    modulo?: true;
    descripcion?: true;
};
export type PermisoCountAggregateInputType = {
    id?: true;
    codigo?: true;
    modulo?: true;
    descripcion?: true;
    _all?: true;
};
export type PermisoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PermisoWhereInput;
    orderBy?: Prisma.PermisoOrderByWithRelationInput | Prisma.PermisoOrderByWithRelationInput[];
    cursor?: Prisma.PermisoWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PermisoCountAggregateInputType;
    _avg?: PermisoAvgAggregateInputType;
    _sum?: PermisoSumAggregateInputType;
    _min?: PermisoMinAggregateInputType;
    _max?: PermisoMaxAggregateInputType;
};
export type GetPermisoAggregateType<T extends PermisoAggregateArgs> = {
    [P in keyof T & keyof AggregatePermiso]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePermiso[P]> : Prisma.GetScalarType<T[P], AggregatePermiso[P]>;
};
export type PermisoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PermisoWhereInput;
    orderBy?: Prisma.PermisoOrderByWithAggregationInput | Prisma.PermisoOrderByWithAggregationInput[];
    by: Prisma.PermisoScalarFieldEnum[] | Prisma.PermisoScalarFieldEnum;
    having?: Prisma.PermisoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PermisoCountAggregateInputType | true;
    _avg?: PermisoAvgAggregateInputType;
    _sum?: PermisoSumAggregateInputType;
    _min?: PermisoMinAggregateInputType;
    _max?: PermisoMaxAggregateInputType;
};
export type PermisoGroupByOutputType = {
    id: number;
    codigo: string;
    modulo: string;
    descripcion: string | null;
    _count: PermisoCountAggregateOutputType | null;
    _avg: PermisoAvgAggregateOutputType | null;
    _sum: PermisoSumAggregateOutputType | null;
    _min: PermisoMinAggregateOutputType | null;
    _max: PermisoMaxAggregateOutputType | null;
};
export type GetPermisoGroupByPayload<T extends PermisoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PermisoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PermisoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PermisoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PermisoGroupByOutputType[P]>;
}>>;
export type PermisoWhereInput = {
    AND?: Prisma.PermisoWhereInput | Prisma.PermisoWhereInput[];
    OR?: Prisma.PermisoWhereInput[];
    NOT?: Prisma.PermisoWhereInput | Prisma.PermisoWhereInput[];
    id?: Prisma.IntFilter<"Permiso"> | number;
    codigo?: Prisma.StringFilter<"Permiso"> | string;
    modulo?: Prisma.StringFilter<"Permiso"> | string;
    descripcion?: Prisma.StringNullableFilter<"Permiso"> | string | null;
    roles?: Prisma.RolPermisoListRelationFilter;
};
export type PermisoOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    modulo?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrderInput | Prisma.SortOrder;
    roles?: Prisma.RolPermisoOrderByRelationAggregateInput;
};
export type PermisoWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    codigo?: string;
    AND?: Prisma.PermisoWhereInput | Prisma.PermisoWhereInput[];
    OR?: Prisma.PermisoWhereInput[];
    NOT?: Prisma.PermisoWhereInput | Prisma.PermisoWhereInput[];
    modulo?: Prisma.StringFilter<"Permiso"> | string;
    descripcion?: Prisma.StringNullableFilter<"Permiso"> | string | null;
    roles?: Prisma.RolPermisoListRelationFilter;
}, "id" | "codigo">;
export type PermisoOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    modulo?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.PermisoCountOrderByAggregateInput;
    _avg?: Prisma.PermisoAvgOrderByAggregateInput;
    _max?: Prisma.PermisoMaxOrderByAggregateInput;
    _min?: Prisma.PermisoMinOrderByAggregateInput;
    _sum?: Prisma.PermisoSumOrderByAggregateInput;
};
export type PermisoScalarWhereWithAggregatesInput = {
    AND?: Prisma.PermisoScalarWhereWithAggregatesInput | Prisma.PermisoScalarWhereWithAggregatesInput[];
    OR?: Prisma.PermisoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PermisoScalarWhereWithAggregatesInput | Prisma.PermisoScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Permiso"> | number;
    codigo?: Prisma.StringWithAggregatesFilter<"Permiso"> | string;
    modulo?: Prisma.StringWithAggregatesFilter<"Permiso"> | string;
    descripcion?: Prisma.StringNullableWithAggregatesFilter<"Permiso"> | string | null;
};
export type PermisoCreateInput = {
    codigo: string;
    modulo: string;
    descripcion?: string | null;
    roles?: Prisma.RolPermisoCreateNestedManyWithoutPermisoInput;
};
export type PermisoUncheckedCreateInput = {
    id?: number;
    codigo: string;
    modulo: string;
    descripcion?: string | null;
    roles?: Prisma.RolPermisoUncheckedCreateNestedManyWithoutPermisoInput;
};
export type PermisoUpdateInput = {
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    modulo?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    roles?: Prisma.RolPermisoUpdateManyWithoutPermisoNestedInput;
};
export type PermisoUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    modulo?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    roles?: Prisma.RolPermisoUncheckedUpdateManyWithoutPermisoNestedInput;
};
export type PermisoCreateManyInput = {
    id?: number;
    codigo: string;
    modulo: string;
    descripcion?: string | null;
};
export type PermisoUpdateManyMutationInput = {
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    modulo?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PermisoUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    modulo?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PermisoCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    modulo?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
};
export type PermisoAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type PermisoMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    modulo?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
};
export type PermisoMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    modulo?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
};
export type PermisoSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type PermisoScalarRelationFilter = {
    is?: Prisma.PermisoWhereInput;
    isNot?: Prisma.PermisoWhereInput;
};
export type PermisoCreateNestedOneWithoutRolesInput = {
    create?: Prisma.XOR<Prisma.PermisoCreateWithoutRolesInput, Prisma.PermisoUncheckedCreateWithoutRolesInput>;
    connectOrCreate?: Prisma.PermisoCreateOrConnectWithoutRolesInput;
    connect?: Prisma.PermisoWhereUniqueInput;
};
export type PermisoUpdateOneRequiredWithoutRolesNestedInput = {
    create?: Prisma.XOR<Prisma.PermisoCreateWithoutRolesInput, Prisma.PermisoUncheckedCreateWithoutRolesInput>;
    connectOrCreate?: Prisma.PermisoCreateOrConnectWithoutRolesInput;
    upsert?: Prisma.PermisoUpsertWithoutRolesInput;
    connect?: Prisma.PermisoWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PermisoUpdateToOneWithWhereWithoutRolesInput, Prisma.PermisoUpdateWithoutRolesInput>, Prisma.PermisoUncheckedUpdateWithoutRolesInput>;
};
export type PermisoCreateWithoutRolesInput = {
    codigo: string;
    modulo: string;
    descripcion?: string | null;
};
export type PermisoUncheckedCreateWithoutRolesInput = {
    id?: number;
    codigo: string;
    modulo: string;
    descripcion?: string | null;
};
export type PermisoCreateOrConnectWithoutRolesInput = {
    where: Prisma.PermisoWhereUniqueInput;
    create: Prisma.XOR<Prisma.PermisoCreateWithoutRolesInput, Prisma.PermisoUncheckedCreateWithoutRolesInput>;
};
export type PermisoUpsertWithoutRolesInput = {
    update: Prisma.XOR<Prisma.PermisoUpdateWithoutRolesInput, Prisma.PermisoUncheckedUpdateWithoutRolesInput>;
    create: Prisma.XOR<Prisma.PermisoCreateWithoutRolesInput, Prisma.PermisoUncheckedCreateWithoutRolesInput>;
    where?: Prisma.PermisoWhereInput;
};
export type PermisoUpdateToOneWithWhereWithoutRolesInput = {
    where?: Prisma.PermisoWhereInput;
    data: Prisma.XOR<Prisma.PermisoUpdateWithoutRolesInput, Prisma.PermisoUncheckedUpdateWithoutRolesInput>;
};
export type PermisoUpdateWithoutRolesInput = {
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    modulo?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PermisoUncheckedUpdateWithoutRolesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    modulo?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PermisoCountOutputType = {
    roles: number;
};
export type PermisoCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    roles?: boolean | PermisoCountOutputTypeCountRolesArgs;
};
export type PermisoCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PermisoCountOutputTypeSelect<ExtArgs> | null;
};
export type PermisoCountOutputTypeCountRolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RolPermisoWhereInput;
};
export type PermisoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    codigo?: boolean;
    modulo?: boolean;
    descripcion?: boolean;
    roles?: boolean | Prisma.Permiso$rolesArgs<ExtArgs>;
    _count?: boolean | Prisma.PermisoCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["permiso"]>;
export type PermisoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    codigo?: boolean;
    modulo?: boolean;
    descripcion?: boolean;
}, ExtArgs["result"]["permiso"]>;
export type PermisoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    codigo?: boolean;
    modulo?: boolean;
    descripcion?: boolean;
}, ExtArgs["result"]["permiso"]>;
export type PermisoSelectScalar = {
    id?: boolean;
    codigo?: boolean;
    modulo?: boolean;
    descripcion?: boolean;
};
export type PermisoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "codigo" | "modulo" | "descripcion", ExtArgs["result"]["permiso"]>;
export type PermisoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    roles?: boolean | Prisma.Permiso$rolesArgs<ExtArgs>;
    _count?: boolean | Prisma.PermisoCountOutputTypeDefaultArgs<ExtArgs>;
};
export type PermisoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type PermisoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $PermisoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Permiso";
    objects: {
        roles: Prisma.$RolPermisoPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        codigo: string;
        modulo: string;
        descripcion: string | null;
    }, ExtArgs["result"]["permiso"]>;
    composites: {};
};
export type PermisoGetPayload<S extends boolean | null | undefined | PermisoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PermisoPayload, S>;
export type PermisoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PermisoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PermisoCountAggregateInputType | true;
};
export interface PermisoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Permiso'];
        meta: {
            name: 'Permiso';
        };
    };
    findUnique<T extends PermisoFindUniqueArgs>(args: Prisma.SelectSubset<T, PermisoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PermisoClient<runtime.Types.Result.GetResult<Prisma.$PermisoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PermisoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PermisoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PermisoClient<runtime.Types.Result.GetResult<Prisma.$PermisoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PermisoFindFirstArgs>(args?: Prisma.SelectSubset<T, PermisoFindFirstArgs<ExtArgs>>): Prisma.Prisma__PermisoClient<runtime.Types.Result.GetResult<Prisma.$PermisoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PermisoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PermisoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PermisoClient<runtime.Types.Result.GetResult<Prisma.$PermisoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PermisoFindManyArgs>(args?: Prisma.SelectSubset<T, PermisoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PermisoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PermisoCreateArgs>(args: Prisma.SelectSubset<T, PermisoCreateArgs<ExtArgs>>): Prisma.Prisma__PermisoClient<runtime.Types.Result.GetResult<Prisma.$PermisoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PermisoCreateManyArgs>(args?: Prisma.SelectSubset<T, PermisoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PermisoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PermisoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PermisoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PermisoDeleteArgs>(args: Prisma.SelectSubset<T, PermisoDeleteArgs<ExtArgs>>): Prisma.Prisma__PermisoClient<runtime.Types.Result.GetResult<Prisma.$PermisoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PermisoUpdateArgs>(args: Prisma.SelectSubset<T, PermisoUpdateArgs<ExtArgs>>): Prisma.Prisma__PermisoClient<runtime.Types.Result.GetResult<Prisma.$PermisoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PermisoDeleteManyArgs>(args?: Prisma.SelectSubset<T, PermisoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PermisoUpdateManyArgs>(args: Prisma.SelectSubset<T, PermisoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PermisoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PermisoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PermisoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PermisoUpsertArgs>(args: Prisma.SelectSubset<T, PermisoUpsertArgs<ExtArgs>>): Prisma.Prisma__PermisoClient<runtime.Types.Result.GetResult<Prisma.$PermisoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PermisoCountArgs>(args?: Prisma.Subset<T, PermisoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PermisoCountAggregateOutputType> : number>;
    aggregate<T extends PermisoAggregateArgs>(args: Prisma.Subset<T, PermisoAggregateArgs>): Prisma.PrismaPromise<GetPermisoAggregateType<T>>;
    groupBy<T extends PermisoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PermisoGroupByArgs['orderBy'];
    } : {
        orderBy?: PermisoGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PermisoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPermisoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PermisoFieldRefs;
}
export interface Prisma__PermisoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    roles<T extends Prisma.Permiso$rolesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Permiso$rolesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RolPermisoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PermisoFieldRefs {
    readonly id: Prisma.FieldRef<"Permiso", 'Int'>;
    readonly codigo: Prisma.FieldRef<"Permiso", 'String'>;
    readonly modulo: Prisma.FieldRef<"Permiso", 'String'>;
    readonly descripcion: Prisma.FieldRef<"Permiso", 'String'>;
}
export type PermisoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PermisoSelect<ExtArgs> | null;
    omit?: Prisma.PermisoOmit<ExtArgs> | null;
    include?: Prisma.PermisoInclude<ExtArgs> | null;
    where: Prisma.PermisoWhereUniqueInput;
};
export type PermisoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PermisoSelect<ExtArgs> | null;
    omit?: Prisma.PermisoOmit<ExtArgs> | null;
    include?: Prisma.PermisoInclude<ExtArgs> | null;
    where: Prisma.PermisoWhereUniqueInput;
};
export type PermisoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PermisoSelect<ExtArgs> | null;
    omit?: Prisma.PermisoOmit<ExtArgs> | null;
    include?: Prisma.PermisoInclude<ExtArgs> | null;
    where?: Prisma.PermisoWhereInput;
    orderBy?: Prisma.PermisoOrderByWithRelationInput | Prisma.PermisoOrderByWithRelationInput[];
    cursor?: Prisma.PermisoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PermisoScalarFieldEnum | Prisma.PermisoScalarFieldEnum[];
};
export type PermisoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PermisoSelect<ExtArgs> | null;
    omit?: Prisma.PermisoOmit<ExtArgs> | null;
    include?: Prisma.PermisoInclude<ExtArgs> | null;
    where?: Prisma.PermisoWhereInput;
    orderBy?: Prisma.PermisoOrderByWithRelationInput | Prisma.PermisoOrderByWithRelationInput[];
    cursor?: Prisma.PermisoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PermisoScalarFieldEnum | Prisma.PermisoScalarFieldEnum[];
};
export type PermisoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PermisoSelect<ExtArgs> | null;
    omit?: Prisma.PermisoOmit<ExtArgs> | null;
    include?: Prisma.PermisoInclude<ExtArgs> | null;
    where?: Prisma.PermisoWhereInput;
    orderBy?: Prisma.PermisoOrderByWithRelationInput | Prisma.PermisoOrderByWithRelationInput[];
    cursor?: Prisma.PermisoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PermisoScalarFieldEnum | Prisma.PermisoScalarFieldEnum[];
};
export type PermisoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PermisoSelect<ExtArgs> | null;
    omit?: Prisma.PermisoOmit<ExtArgs> | null;
    include?: Prisma.PermisoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PermisoCreateInput, Prisma.PermisoUncheckedCreateInput>;
};
export type PermisoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PermisoCreateManyInput | Prisma.PermisoCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PermisoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PermisoSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PermisoOmit<ExtArgs> | null;
    data: Prisma.PermisoCreateManyInput | Prisma.PermisoCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PermisoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PermisoSelect<ExtArgs> | null;
    omit?: Prisma.PermisoOmit<ExtArgs> | null;
    include?: Prisma.PermisoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PermisoUpdateInput, Prisma.PermisoUncheckedUpdateInput>;
    where: Prisma.PermisoWhereUniqueInput;
};
export type PermisoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PermisoUpdateManyMutationInput, Prisma.PermisoUncheckedUpdateManyInput>;
    where?: Prisma.PermisoWhereInput;
    limit?: number;
};
export type PermisoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PermisoSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PermisoOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PermisoUpdateManyMutationInput, Prisma.PermisoUncheckedUpdateManyInput>;
    where?: Prisma.PermisoWhereInput;
    limit?: number;
};
export type PermisoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PermisoSelect<ExtArgs> | null;
    omit?: Prisma.PermisoOmit<ExtArgs> | null;
    include?: Prisma.PermisoInclude<ExtArgs> | null;
    where: Prisma.PermisoWhereUniqueInput;
    create: Prisma.XOR<Prisma.PermisoCreateInput, Prisma.PermisoUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PermisoUpdateInput, Prisma.PermisoUncheckedUpdateInput>;
};
export type PermisoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PermisoSelect<ExtArgs> | null;
    omit?: Prisma.PermisoOmit<ExtArgs> | null;
    include?: Prisma.PermisoInclude<ExtArgs> | null;
    where: Prisma.PermisoWhereUniqueInput;
};
export type PermisoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PermisoWhereInput;
    limit?: number;
};
export type Permiso$rolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type PermisoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PermisoSelect<ExtArgs> | null;
    omit?: Prisma.PermisoOmit<ExtArgs> | null;
    include?: Prisma.PermisoInclude<ExtArgs> | null;
};
