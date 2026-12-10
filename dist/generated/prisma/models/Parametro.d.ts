import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ParametroModel = runtime.Types.Result.DefaultSelection<Prisma.$ParametroPayload>;
export type AggregateParametro = {
    _count: ParametroCountAggregateOutputType | null;
    _min: ParametroMinAggregateOutputType | null;
    _max: ParametroMaxAggregateOutputType | null;
};
export type ParametroMinAggregateOutputType = {
    clave: string | null;
    valor: string | null;
    descripcion: string | null;
};
export type ParametroMaxAggregateOutputType = {
    clave: string | null;
    valor: string | null;
    descripcion: string | null;
};
export type ParametroCountAggregateOutputType = {
    clave: number;
    valor: number;
    descripcion: number;
    _all: number;
};
export type ParametroMinAggregateInputType = {
    clave?: true;
    valor?: true;
    descripcion?: true;
};
export type ParametroMaxAggregateInputType = {
    clave?: true;
    valor?: true;
    descripcion?: true;
};
export type ParametroCountAggregateInputType = {
    clave?: true;
    valor?: true;
    descripcion?: true;
    _all?: true;
};
export type ParametroAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ParametroWhereInput;
    orderBy?: Prisma.ParametroOrderByWithRelationInput | Prisma.ParametroOrderByWithRelationInput[];
    cursor?: Prisma.ParametroWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ParametroCountAggregateInputType;
    _min?: ParametroMinAggregateInputType;
    _max?: ParametroMaxAggregateInputType;
};
export type GetParametroAggregateType<T extends ParametroAggregateArgs> = {
    [P in keyof T & keyof AggregateParametro]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateParametro[P]> : Prisma.GetScalarType<T[P], AggregateParametro[P]>;
};
export type ParametroGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ParametroWhereInput;
    orderBy?: Prisma.ParametroOrderByWithAggregationInput | Prisma.ParametroOrderByWithAggregationInput[];
    by: Prisma.ParametroScalarFieldEnum[] | Prisma.ParametroScalarFieldEnum;
    having?: Prisma.ParametroScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ParametroCountAggregateInputType | true;
    _min?: ParametroMinAggregateInputType;
    _max?: ParametroMaxAggregateInputType;
};
export type ParametroGroupByOutputType = {
    clave: string;
    valor: string;
    descripcion: string | null;
    _count: ParametroCountAggregateOutputType | null;
    _min: ParametroMinAggregateOutputType | null;
    _max: ParametroMaxAggregateOutputType | null;
};
export type GetParametroGroupByPayload<T extends ParametroGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ParametroGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ParametroGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ParametroGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ParametroGroupByOutputType[P]>;
}>>;
export type ParametroWhereInput = {
    AND?: Prisma.ParametroWhereInput | Prisma.ParametroWhereInput[];
    OR?: Prisma.ParametroWhereInput[];
    NOT?: Prisma.ParametroWhereInput | Prisma.ParametroWhereInput[];
    clave?: Prisma.StringFilter<"Parametro"> | string;
    valor?: Prisma.StringFilter<"Parametro"> | string;
    descripcion?: Prisma.StringNullableFilter<"Parametro"> | string | null;
};
export type ParametroOrderByWithRelationInput = {
    clave?: Prisma.SortOrder;
    valor?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrderInput | Prisma.SortOrder;
};
export type ParametroWhereUniqueInput = Prisma.AtLeast<{
    clave?: string;
    AND?: Prisma.ParametroWhereInput | Prisma.ParametroWhereInput[];
    OR?: Prisma.ParametroWhereInput[];
    NOT?: Prisma.ParametroWhereInput | Prisma.ParametroWhereInput[];
    valor?: Prisma.StringFilter<"Parametro"> | string;
    descripcion?: Prisma.StringNullableFilter<"Parametro"> | string | null;
}, "clave">;
export type ParametroOrderByWithAggregationInput = {
    clave?: Prisma.SortOrder;
    valor?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ParametroCountOrderByAggregateInput;
    _max?: Prisma.ParametroMaxOrderByAggregateInput;
    _min?: Prisma.ParametroMinOrderByAggregateInput;
};
export type ParametroScalarWhereWithAggregatesInput = {
    AND?: Prisma.ParametroScalarWhereWithAggregatesInput | Prisma.ParametroScalarWhereWithAggregatesInput[];
    OR?: Prisma.ParametroScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ParametroScalarWhereWithAggregatesInput | Prisma.ParametroScalarWhereWithAggregatesInput[];
    clave?: Prisma.StringWithAggregatesFilter<"Parametro"> | string;
    valor?: Prisma.StringWithAggregatesFilter<"Parametro"> | string;
    descripcion?: Prisma.StringNullableWithAggregatesFilter<"Parametro"> | string | null;
};
export type ParametroCreateInput = {
    clave: string;
    valor: string;
    descripcion?: string | null;
};
export type ParametroUncheckedCreateInput = {
    clave: string;
    valor: string;
    descripcion?: string | null;
};
export type ParametroUpdateInput = {
    clave?: Prisma.StringFieldUpdateOperationsInput | string;
    valor?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ParametroUncheckedUpdateInput = {
    clave?: Prisma.StringFieldUpdateOperationsInput | string;
    valor?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ParametroCreateManyInput = {
    clave: string;
    valor: string;
    descripcion?: string | null;
};
export type ParametroUpdateManyMutationInput = {
    clave?: Prisma.StringFieldUpdateOperationsInput | string;
    valor?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ParametroUncheckedUpdateManyInput = {
    clave?: Prisma.StringFieldUpdateOperationsInput | string;
    valor?: Prisma.StringFieldUpdateOperationsInput | string;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ParametroCountOrderByAggregateInput = {
    clave?: Prisma.SortOrder;
    valor?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
};
export type ParametroMaxOrderByAggregateInput = {
    clave?: Prisma.SortOrder;
    valor?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
};
export type ParametroMinOrderByAggregateInput = {
    clave?: Prisma.SortOrder;
    valor?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
};
export type ParametroSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    clave?: boolean;
    valor?: boolean;
    descripcion?: boolean;
}, ExtArgs["result"]["parametro"]>;
export type ParametroSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    clave?: boolean;
    valor?: boolean;
    descripcion?: boolean;
}, ExtArgs["result"]["parametro"]>;
export type ParametroSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    clave?: boolean;
    valor?: boolean;
    descripcion?: boolean;
}, ExtArgs["result"]["parametro"]>;
export type ParametroSelectScalar = {
    clave?: boolean;
    valor?: boolean;
    descripcion?: boolean;
};
export type ParametroOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"clave" | "valor" | "descripcion", ExtArgs["result"]["parametro"]>;
export type $ParametroPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Parametro";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        clave: string;
        valor: string;
        descripcion: string | null;
    }, ExtArgs["result"]["parametro"]>;
    composites: {};
};
export type ParametroGetPayload<S extends boolean | null | undefined | ParametroDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ParametroPayload, S>;
export type ParametroCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ParametroFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ParametroCountAggregateInputType | true;
};
export interface ParametroDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Parametro'];
        meta: {
            name: 'Parametro';
        };
    };
    findUnique<T extends ParametroFindUniqueArgs>(args: Prisma.SelectSubset<T, ParametroFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ParametroClient<runtime.Types.Result.GetResult<Prisma.$ParametroPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ParametroFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ParametroFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ParametroClient<runtime.Types.Result.GetResult<Prisma.$ParametroPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ParametroFindFirstArgs>(args?: Prisma.SelectSubset<T, ParametroFindFirstArgs<ExtArgs>>): Prisma.Prisma__ParametroClient<runtime.Types.Result.GetResult<Prisma.$ParametroPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ParametroFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ParametroFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ParametroClient<runtime.Types.Result.GetResult<Prisma.$ParametroPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ParametroFindManyArgs>(args?: Prisma.SelectSubset<T, ParametroFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ParametroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ParametroCreateArgs>(args: Prisma.SelectSubset<T, ParametroCreateArgs<ExtArgs>>): Prisma.Prisma__ParametroClient<runtime.Types.Result.GetResult<Prisma.$ParametroPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ParametroCreateManyArgs>(args?: Prisma.SelectSubset<T, ParametroCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ParametroCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ParametroCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ParametroPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ParametroDeleteArgs>(args: Prisma.SelectSubset<T, ParametroDeleteArgs<ExtArgs>>): Prisma.Prisma__ParametroClient<runtime.Types.Result.GetResult<Prisma.$ParametroPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ParametroUpdateArgs>(args: Prisma.SelectSubset<T, ParametroUpdateArgs<ExtArgs>>): Prisma.Prisma__ParametroClient<runtime.Types.Result.GetResult<Prisma.$ParametroPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ParametroDeleteManyArgs>(args?: Prisma.SelectSubset<T, ParametroDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ParametroUpdateManyArgs>(args: Prisma.SelectSubset<T, ParametroUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ParametroUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ParametroUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ParametroPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ParametroUpsertArgs>(args: Prisma.SelectSubset<T, ParametroUpsertArgs<ExtArgs>>): Prisma.Prisma__ParametroClient<runtime.Types.Result.GetResult<Prisma.$ParametroPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ParametroCountArgs>(args?: Prisma.Subset<T, ParametroCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ParametroCountAggregateOutputType> : number>;
    aggregate<T extends ParametroAggregateArgs>(args: Prisma.Subset<T, ParametroAggregateArgs>): Prisma.PrismaPromise<GetParametroAggregateType<T>>;
    groupBy<T extends ParametroGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ParametroGroupByArgs['orderBy'];
    } : {
        orderBy?: ParametroGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ParametroGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetParametroGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ParametroFieldRefs;
}
export interface Prisma__ParametroClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ParametroFieldRefs {
    readonly clave: Prisma.FieldRef<"Parametro", 'String'>;
    readonly valor: Prisma.FieldRef<"Parametro", 'String'>;
    readonly descripcion: Prisma.FieldRef<"Parametro", 'String'>;
}
export type ParametroFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParametroSelect<ExtArgs> | null;
    omit?: Prisma.ParametroOmit<ExtArgs> | null;
    where: Prisma.ParametroWhereUniqueInput;
};
export type ParametroFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParametroSelect<ExtArgs> | null;
    omit?: Prisma.ParametroOmit<ExtArgs> | null;
    where: Prisma.ParametroWhereUniqueInput;
};
export type ParametroFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParametroSelect<ExtArgs> | null;
    omit?: Prisma.ParametroOmit<ExtArgs> | null;
    where?: Prisma.ParametroWhereInput;
    orderBy?: Prisma.ParametroOrderByWithRelationInput | Prisma.ParametroOrderByWithRelationInput[];
    cursor?: Prisma.ParametroWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ParametroScalarFieldEnum | Prisma.ParametroScalarFieldEnum[];
};
export type ParametroFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParametroSelect<ExtArgs> | null;
    omit?: Prisma.ParametroOmit<ExtArgs> | null;
    where?: Prisma.ParametroWhereInput;
    orderBy?: Prisma.ParametroOrderByWithRelationInput | Prisma.ParametroOrderByWithRelationInput[];
    cursor?: Prisma.ParametroWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ParametroScalarFieldEnum | Prisma.ParametroScalarFieldEnum[];
};
export type ParametroFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParametroSelect<ExtArgs> | null;
    omit?: Prisma.ParametroOmit<ExtArgs> | null;
    where?: Prisma.ParametroWhereInput;
    orderBy?: Prisma.ParametroOrderByWithRelationInput | Prisma.ParametroOrderByWithRelationInput[];
    cursor?: Prisma.ParametroWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ParametroScalarFieldEnum | Prisma.ParametroScalarFieldEnum[];
};
export type ParametroCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParametroSelect<ExtArgs> | null;
    omit?: Prisma.ParametroOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ParametroCreateInput, Prisma.ParametroUncheckedCreateInput>;
};
export type ParametroCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ParametroCreateManyInput | Prisma.ParametroCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ParametroCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParametroSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ParametroOmit<ExtArgs> | null;
    data: Prisma.ParametroCreateManyInput | Prisma.ParametroCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ParametroUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParametroSelect<ExtArgs> | null;
    omit?: Prisma.ParametroOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ParametroUpdateInput, Prisma.ParametroUncheckedUpdateInput>;
    where: Prisma.ParametroWhereUniqueInput;
};
export type ParametroUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ParametroUpdateManyMutationInput, Prisma.ParametroUncheckedUpdateManyInput>;
    where?: Prisma.ParametroWhereInput;
    limit?: number;
};
export type ParametroUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParametroSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ParametroOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ParametroUpdateManyMutationInput, Prisma.ParametroUncheckedUpdateManyInput>;
    where?: Prisma.ParametroWhereInput;
    limit?: number;
};
export type ParametroUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParametroSelect<ExtArgs> | null;
    omit?: Prisma.ParametroOmit<ExtArgs> | null;
    where: Prisma.ParametroWhereUniqueInput;
    create: Prisma.XOR<Prisma.ParametroCreateInput, Prisma.ParametroUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ParametroUpdateInput, Prisma.ParametroUncheckedUpdateInput>;
};
export type ParametroDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParametroSelect<ExtArgs> | null;
    omit?: Prisma.ParametroOmit<ExtArgs> | null;
    where: Prisma.ParametroWhereUniqueInput;
};
export type ParametroDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ParametroWhereInput;
    limit?: number;
};
export type ParametroDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParametroSelect<ExtArgs> | null;
    omit?: Prisma.ParametroOmit<ExtArgs> | null;
};
