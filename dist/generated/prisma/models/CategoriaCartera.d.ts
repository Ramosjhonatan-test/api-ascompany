import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CategoriaCarteraModel = runtime.Types.Result.DefaultSelection<Prisma.$CategoriaCarteraPayload>;
export type AggregateCategoriaCartera = {
    _count: CategoriaCarteraCountAggregateOutputType | null;
    _avg: CategoriaCarteraAvgAggregateOutputType | null;
    _sum: CategoriaCarteraSumAggregateOutputType | null;
    _min: CategoriaCarteraMinAggregateOutputType | null;
    _max: CategoriaCarteraMaxAggregateOutputType | null;
};
export type CategoriaCarteraAvgAggregateOutputType = {
    id: number | null;
    diasDesde: number | null;
    diasHasta: number | null;
    orden: number | null;
};
export type CategoriaCarteraSumAggregateOutputType = {
    id: number | null;
    diasDesde: number | null;
    diasHasta: number | null;
    orden: number | null;
};
export type CategoriaCarteraMinAggregateOutputType = {
    id: number | null;
    codigo: string | null;
    nombre: string | null;
    diasDesde: number | null;
    diasHasta: number | null;
    orden: number | null;
};
export type CategoriaCarteraMaxAggregateOutputType = {
    id: number | null;
    codigo: string | null;
    nombre: string | null;
    diasDesde: number | null;
    diasHasta: number | null;
    orden: number | null;
};
export type CategoriaCarteraCountAggregateOutputType = {
    id: number;
    codigo: number;
    nombre: number;
    diasDesde: number;
    diasHasta: number;
    orden: number;
    _all: number;
};
export type CategoriaCarteraAvgAggregateInputType = {
    id?: true;
    diasDesde?: true;
    diasHasta?: true;
    orden?: true;
};
export type CategoriaCarteraSumAggregateInputType = {
    id?: true;
    diasDesde?: true;
    diasHasta?: true;
    orden?: true;
};
export type CategoriaCarteraMinAggregateInputType = {
    id?: true;
    codigo?: true;
    nombre?: true;
    diasDesde?: true;
    diasHasta?: true;
    orden?: true;
};
export type CategoriaCarteraMaxAggregateInputType = {
    id?: true;
    codigo?: true;
    nombre?: true;
    diasDesde?: true;
    diasHasta?: true;
    orden?: true;
};
export type CategoriaCarteraCountAggregateInputType = {
    id?: true;
    codigo?: true;
    nombre?: true;
    diasDesde?: true;
    diasHasta?: true;
    orden?: true;
    _all?: true;
};
export type CategoriaCarteraAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CategoriaCarteraWhereInput;
    orderBy?: Prisma.CategoriaCarteraOrderByWithRelationInput | Prisma.CategoriaCarteraOrderByWithRelationInput[];
    cursor?: Prisma.CategoriaCarteraWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CategoriaCarteraCountAggregateInputType;
    _avg?: CategoriaCarteraAvgAggregateInputType;
    _sum?: CategoriaCarteraSumAggregateInputType;
    _min?: CategoriaCarteraMinAggregateInputType;
    _max?: CategoriaCarteraMaxAggregateInputType;
};
export type GetCategoriaCarteraAggregateType<T extends CategoriaCarteraAggregateArgs> = {
    [P in keyof T & keyof AggregateCategoriaCartera]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCategoriaCartera[P]> : Prisma.GetScalarType<T[P], AggregateCategoriaCartera[P]>;
};
export type CategoriaCarteraGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CategoriaCarteraWhereInput;
    orderBy?: Prisma.CategoriaCarteraOrderByWithAggregationInput | Prisma.CategoriaCarteraOrderByWithAggregationInput[];
    by: Prisma.CategoriaCarteraScalarFieldEnum[] | Prisma.CategoriaCarteraScalarFieldEnum;
    having?: Prisma.CategoriaCarteraScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CategoriaCarteraCountAggregateInputType | true;
    _avg?: CategoriaCarteraAvgAggregateInputType;
    _sum?: CategoriaCarteraSumAggregateInputType;
    _min?: CategoriaCarteraMinAggregateInputType;
    _max?: CategoriaCarteraMaxAggregateInputType;
};
export type CategoriaCarteraGroupByOutputType = {
    id: number;
    codigo: string;
    nombre: string;
    diasDesde: number;
    diasHasta: number | null;
    orden: number;
    _count: CategoriaCarteraCountAggregateOutputType | null;
    _avg: CategoriaCarteraAvgAggregateOutputType | null;
    _sum: CategoriaCarteraSumAggregateOutputType | null;
    _min: CategoriaCarteraMinAggregateOutputType | null;
    _max: CategoriaCarteraMaxAggregateOutputType | null;
};
export type GetCategoriaCarteraGroupByPayload<T extends CategoriaCarteraGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CategoriaCarteraGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CategoriaCarteraGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CategoriaCarteraGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CategoriaCarteraGroupByOutputType[P]>;
}>>;
export type CategoriaCarteraWhereInput = {
    AND?: Prisma.CategoriaCarteraWhereInput | Prisma.CategoriaCarteraWhereInput[];
    OR?: Prisma.CategoriaCarteraWhereInput[];
    NOT?: Prisma.CategoriaCarteraWhereInput | Prisma.CategoriaCarteraWhereInput[];
    id?: Prisma.IntFilter<"CategoriaCartera"> | number;
    codigo?: Prisma.StringFilter<"CategoriaCartera"> | string;
    nombre?: Prisma.StringFilter<"CategoriaCartera"> | string;
    diasDesde?: Prisma.IntFilter<"CategoriaCartera"> | number;
    diasHasta?: Prisma.IntNullableFilter<"CategoriaCartera"> | number | null;
    orden?: Prisma.IntFilter<"CategoriaCartera"> | number;
};
export type CategoriaCarteraOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    diasDesde?: Prisma.SortOrder;
    diasHasta?: Prisma.SortOrderInput | Prisma.SortOrder;
    orden?: Prisma.SortOrder;
};
export type CategoriaCarteraWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    codigo?: string;
    AND?: Prisma.CategoriaCarteraWhereInput | Prisma.CategoriaCarteraWhereInput[];
    OR?: Prisma.CategoriaCarteraWhereInput[];
    NOT?: Prisma.CategoriaCarteraWhereInput | Prisma.CategoriaCarteraWhereInput[];
    nombre?: Prisma.StringFilter<"CategoriaCartera"> | string;
    diasDesde?: Prisma.IntFilter<"CategoriaCartera"> | number;
    diasHasta?: Prisma.IntNullableFilter<"CategoriaCartera"> | number | null;
    orden?: Prisma.IntFilter<"CategoriaCartera"> | number;
}, "id" | "codigo">;
export type CategoriaCarteraOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    diasDesde?: Prisma.SortOrder;
    diasHasta?: Prisma.SortOrderInput | Prisma.SortOrder;
    orden?: Prisma.SortOrder;
    _count?: Prisma.CategoriaCarteraCountOrderByAggregateInput;
    _avg?: Prisma.CategoriaCarteraAvgOrderByAggregateInput;
    _max?: Prisma.CategoriaCarteraMaxOrderByAggregateInput;
    _min?: Prisma.CategoriaCarteraMinOrderByAggregateInput;
    _sum?: Prisma.CategoriaCarteraSumOrderByAggregateInput;
};
export type CategoriaCarteraScalarWhereWithAggregatesInput = {
    AND?: Prisma.CategoriaCarteraScalarWhereWithAggregatesInput | Prisma.CategoriaCarteraScalarWhereWithAggregatesInput[];
    OR?: Prisma.CategoriaCarteraScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CategoriaCarteraScalarWhereWithAggregatesInput | Prisma.CategoriaCarteraScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"CategoriaCartera"> | number;
    codigo?: Prisma.StringWithAggregatesFilter<"CategoriaCartera"> | string;
    nombre?: Prisma.StringWithAggregatesFilter<"CategoriaCartera"> | string;
    diasDesde?: Prisma.IntWithAggregatesFilter<"CategoriaCartera"> | number;
    diasHasta?: Prisma.IntNullableWithAggregatesFilter<"CategoriaCartera"> | number | null;
    orden?: Prisma.IntWithAggregatesFilter<"CategoriaCartera"> | number;
};
export type CategoriaCarteraCreateInput = {
    codigo: string;
    nombre: string;
    diasDesde: number;
    diasHasta?: number | null;
    orden: number;
};
export type CategoriaCarteraUncheckedCreateInput = {
    id?: number;
    codigo: string;
    nombre: string;
    diasDesde: number;
    diasHasta?: number | null;
    orden: number;
};
export type CategoriaCarteraUpdateInput = {
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    diasDesde?: Prisma.IntFieldUpdateOperationsInput | number;
    diasHasta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    orden?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type CategoriaCarteraUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    diasDesde?: Prisma.IntFieldUpdateOperationsInput | number;
    diasHasta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    orden?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type CategoriaCarteraCreateManyInput = {
    id?: number;
    codigo: string;
    nombre: string;
    diasDesde: number;
    diasHasta?: number | null;
    orden: number;
};
export type CategoriaCarteraUpdateManyMutationInput = {
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    diasDesde?: Prisma.IntFieldUpdateOperationsInput | number;
    diasHasta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    orden?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type CategoriaCarteraUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    diasDesde?: Prisma.IntFieldUpdateOperationsInput | number;
    diasHasta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    orden?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type CategoriaCarteraCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    diasDesde?: Prisma.SortOrder;
    diasHasta?: Prisma.SortOrder;
    orden?: Prisma.SortOrder;
};
export type CategoriaCarteraAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    diasDesde?: Prisma.SortOrder;
    diasHasta?: Prisma.SortOrder;
    orden?: Prisma.SortOrder;
};
export type CategoriaCarteraMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    diasDesde?: Prisma.SortOrder;
    diasHasta?: Prisma.SortOrder;
    orden?: Prisma.SortOrder;
};
export type CategoriaCarteraMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    codigo?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    diasDesde?: Prisma.SortOrder;
    diasHasta?: Prisma.SortOrder;
    orden?: Prisma.SortOrder;
};
export type CategoriaCarteraSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    diasDesde?: Prisma.SortOrder;
    diasHasta?: Prisma.SortOrder;
    orden?: Prisma.SortOrder;
};
export type CategoriaCarteraSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    codigo?: boolean;
    nombre?: boolean;
    diasDesde?: boolean;
    diasHasta?: boolean;
    orden?: boolean;
}, ExtArgs["result"]["categoriaCartera"]>;
export type CategoriaCarteraSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    codigo?: boolean;
    nombre?: boolean;
    diasDesde?: boolean;
    diasHasta?: boolean;
    orden?: boolean;
}, ExtArgs["result"]["categoriaCartera"]>;
export type CategoriaCarteraSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    codigo?: boolean;
    nombre?: boolean;
    diasDesde?: boolean;
    diasHasta?: boolean;
    orden?: boolean;
}, ExtArgs["result"]["categoriaCartera"]>;
export type CategoriaCarteraSelectScalar = {
    id?: boolean;
    codigo?: boolean;
    nombre?: boolean;
    diasDesde?: boolean;
    diasHasta?: boolean;
    orden?: boolean;
};
export type CategoriaCarteraOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "codigo" | "nombre" | "diasDesde" | "diasHasta" | "orden", ExtArgs["result"]["categoriaCartera"]>;
export type $CategoriaCarteraPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CategoriaCartera";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        codigo: string;
        nombre: string;
        diasDesde: number;
        diasHasta: number | null;
        orden: number;
    }, ExtArgs["result"]["categoriaCartera"]>;
    composites: {};
};
export type CategoriaCarteraGetPayload<S extends boolean | null | undefined | CategoriaCarteraDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CategoriaCarteraPayload, S>;
export type CategoriaCarteraCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CategoriaCarteraFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CategoriaCarteraCountAggregateInputType | true;
};
export interface CategoriaCarteraDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CategoriaCartera'];
        meta: {
            name: 'CategoriaCartera';
        };
    };
    findUnique<T extends CategoriaCarteraFindUniqueArgs>(args: Prisma.SelectSubset<T, CategoriaCarteraFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CategoriaCarteraClient<runtime.Types.Result.GetResult<Prisma.$CategoriaCarteraPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CategoriaCarteraFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CategoriaCarteraFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CategoriaCarteraClient<runtime.Types.Result.GetResult<Prisma.$CategoriaCarteraPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CategoriaCarteraFindFirstArgs>(args?: Prisma.SelectSubset<T, CategoriaCarteraFindFirstArgs<ExtArgs>>): Prisma.Prisma__CategoriaCarteraClient<runtime.Types.Result.GetResult<Prisma.$CategoriaCarteraPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CategoriaCarteraFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CategoriaCarteraFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CategoriaCarteraClient<runtime.Types.Result.GetResult<Prisma.$CategoriaCarteraPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CategoriaCarteraFindManyArgs>(args?: Prisma.SelectSubset<T, CategoriaCarteraFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CategoriaCarteraPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CategoriaCarteraCreateArgs>(args: Prisma.SelectSubset<T, CategoriaCarteraCreateArgs<ExtArgs>>): Prisma.Prisma__CategoriaCarteraClient<runtime.Types.Result.GetResult<Prisma.$CategoriaCarteraPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CategoriaCarteraCreateManyArgs>(args?: Prisma.SelectSubset<T, CategoriaCarteraCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CategoriaCarteraCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CategoriaCarteraCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CategoriaCarteraPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CategoriaCarteraDeleteArgs>(args: Prisma.SelectSubset<T, CategoriaCarteraDeleteArgs<ExtArgs>>): Prisma.Prisma__CategoriaCarteraClient<runtime.Types.Result.GetResult<Prisma.$CategoriaCarteraPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CategoriaCarteraUpdateArgs>(args: Prisma.SelectSubset<T, CategoriaCarteraUpdateArgs<ExtArgs>>): Prisma.Prisma__CategoriaCarteraClient<runtime.Types.Result.GetResult<Prisma.$CategoriaCarteraPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CategoriaCarteraDeleteManyArgs>(args?: Prisma.SelectSubset<T, CategoriaCarteraDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CategoriaCarteraUpdateManyArgs>(args: Prisma.SelectSubset<T, CategoriaCarteraUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CategoriaCarteraUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CategoriaCarteraUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CategoriaCarteraPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CategoriaCarteraUpsertArgs>(args: Prisma.SelectSubset<T, CategoriaCarteraUpsertArgs<ExtArgs>>): Prisma.Prisma__CategoriaCarteraClient<runtime.Types.Result.GetResult<Prisma.$CategoriaCarteraPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CategoriaCarteraCountArgs>(args?: Prisma.Subset<T, CategoriaCarteraCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CategoriaCarteraCountAggregateOutputType> : number>;
    aggregate<T extends CategoriaCarteraAggregateArgs>(args: Prisma.Subset<T, CategoriaCarteraAggregateArgs>): Prisma.PrismaPromise<GetCategoriaCarteraAggregateType<T>>;
    groupBy<T extends CategoriaCarteraGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CategoriaCarteraGroupByArgs['orderBy'];
    } : {
        orderBy?: CategoriaCarteraGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CategoriaCarteraGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCategoriaCarteraGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CategoriaCarteraFieldRefs;
}
export interface Prisma__CategoriaCarteraClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CategoriaCarteraFieldRefs {
    readonly id: Prisma.FieldRef<"CategoriaCartera", 'Int'>;
    readonly codigo: Prisma.FieldRef<"CategoriaCartera", 'String'>;
    readonly nombre: Prisma.FieldRef<"CategoriaCartera", 'String'>;
    readonly diasDesde: Prisma.FieldRef<"CategoriaCartera", 'Int'>;
    readonly diasHasta: Prisma.FieldRef<"CategoriaCartera", 'Int'>;
    readonly orden: Prisma.FieldRef<"CategoriaCartera", 'Int'>;
}
export type CategoriaCarteraFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CategoriaCarteraSelect<ExtArgs> | null;
    omit?: Prisma.CategoriaCarteraOmit<ExtArgs> | null;
    where: Prisma.CategoriaCarteraWhereUniqueInput;
};
export type CategoriaCarteraFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CategoriaCarteraSelect<ExtArgs> | null;
    omit?: Prisma.CategoriaCarteraOmit<ExtArgs> | null;
    where: Prisma.CategoriaCarteraWhereUniqueInput;
};
export type CategoriaCarteraFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CategoriaCarteraSelect<ExtArgs> | null;
    omit?: Prisma.CategoriaCarteraOmit<ExtArgs> | null;
    where?: Prisma.CategoriaCarteraWhereInput;
    orderBy?: Prisma.CategoriaCarteraOrderByWithRelationInput | Prisma.CategoriaCarteraOrderByWithRelationInput[];
    cursor?: Prisma.CategoriaCarteraWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CategoriaCarteraScalarFieldEnum | Prisma.CategoriaCarteraScalarFieldEnum[];
};
export type CategoriaCarteraFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CategoriaCarteraSelect<ExtArgs> | null;
    omit?: Prisma.CategoriaCarteraOmit<ExtArgs> | null;
    where?: Prisma.CategoriaCarteraWhereInput;
    orderBy?: Prisma.CategoriaCarteraOrderByWithRelationInput | Prisma.CategoriaCarteraOrderByWithRelationInput[];
    cursor?: Prisma.CategoriaCarteraWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CategoriaCarteraScalarFieldEnum | Prisma.CategoriaCarteraScalarFieldEnum[];
};
export type CategoriaCarteraFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CategoriaCarteraSelect<ExtArgs> | null;
    omit?: Prisma.CategoriaCarteraOmit<ExtArgs> | null;
    where?: Prisma.CategoriaCarteraWhereInput;
    orderBy?: Prisma.CategoriaCarteraOrderByWithRelationInput | Prisma.CategoriaCarteraOrderByWithRelationInput[];
    cursor?: Prisma.CategoriaCarteraWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CategoriaCarteraScalarFieldEnum | Prisma.CategoriaCarteraScalarFieldEnum[];
};
export type CategoriaCarteraCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CategoriaCarteraSelect<ExtArgs> | null;
    omit?: Prisma.CategoriaCarteraOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CategoriaCarteraCreateInput, Prisma.CategoriaCarteraUncheckedCreateInput>;
};
export type CategoriaCarteraCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CategoriaCarteraCreateManyInput | Prisma.CategoriaCarteraCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CategoriaCarteraCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CategoriaCarteraSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CategoriaCarteraOmit<ExtArgs> | null;
    data: Prisma.CategoriaCarteraCreateManyInput | Prisma.CategoriaCarteraCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CategoriaCarteraUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CategoriaCarteraSelect<ExtArgs> | null;
    omit?: Prisma.CategoriaCarteraOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CategoriaCarteraUpdateInput, Prisma.CategoriaCarteraUncheckedUpdateInput>;
    where: Prisma.CategoriaCarteraWhereUniqueInput;
};
export type CategoriaCarteraUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CategoriaCarteraUpdateManyMutationInput, Prisma.CategoriaCarteraUncheckedUpdateManyInput>;
    where?: Prisma.CategoriaCarteraWhereInput;
    limit?: number;
};
export type CategoriaCarteraUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CategoriaCarteraSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CategoriaCarteraOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CategoriaCarteraUpdateManyMutationInput, Prisma.CategoriaCarteraUncheckedUpdateManyInput>;
    where?: Prisma.CategoriaCarteraWhereInput;
    limit?: number;
};
export type CategoriaCarteraUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CategoriaCarteraSelect<ExtArgs> | null;
    omit?: Prisma.CategoriaCarteraOmit<ExtArgs> | null;
    where: Prisma.CategoriaCarteraWhereUniqueInput;
    create: Prisma.XOR<Prisma.CategoriaCarteraCreateInput, Prisma.CategoriaCarteraUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CategoriaCarteraUpdateInput, Prisma.CategoriaCarteraUncheckedUpdateInput>;
};
export type CategoriaCarteraDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CategoriaCarteraSelect<ExtArgs> | null;
    omit?: Prisma.CategoriaCarteraOmit<ExtArgs> | null;
    where: Prisma.CategoriaCarteraWhereUniqueInput;
};
export type CategoriaCarteraDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CategoriaCarteraWhereInput;
    limit?: number;
};
export type CategoriaCarteraDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CategoriaCarteraSelect<ExtArgs> | null;
    omit?: Prisma.CategoriaCarteraOmit<ExtArgs> | null;
};
