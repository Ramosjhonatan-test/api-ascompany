import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type TramoMoraModel = runtime.Types.Result.DefaultSelection<Prisma.$TramoMoraPayload>;
export type AggregateTramoMora = {
    _count: TramoMoraCountAggregateOutputType | null;
    _avg: TramoMoraAvgAggregateOutputType | null;
    _sum: TramoMoraSumAggregateOutputType | null;
    _min: TramoMoraMinAggregateOutputType | null;
    _max: TramoMoraMaxAggregateOutputType | null;
};
export type TramoMoraAvgAggregateOutputType = {
    id: number | null;
    diasDesde: number | null;
    diasHasta: number | null;
    tasaAnual: runtime.Decimal | null;
};
export type TramoMoraSumAggregateOutputType = {
    id: number | null;
    diasDesde: number | null;
    diasHasta: number | null;
    tasaAnual: runtime.Decimal | null;
};
export type TramoMoraMinAggregateOutputType = {
    id: number | null;
    diasDesde: number | null;
    diasHasta: number | null;
    tasaAnual: runtime.Decimal | null;
    activo: boolean | null;
};
export type TramoMoraMaxAggregateOutputType = {
    id: number | null;
    diasDesde: number | null;
    diasHasta: number | null;
    tasaAnual: runtime.Decimal | null;
    activo: boolean | null;
};
export type TramoMoraCountAggregateOutputType = {
    id: number;
    diasDesde: number;
    diasHasta: number;
    tasaAnual: number;
    activo: number;
    _all: number;
};
export type TramoMoraAvgAggregateInputType = {
    id?: true;
    diasDesde?: true;
    diasHasta?: true;
    tasaAnual?: true;
};
export type TramoMoraSumAggregateInputType = {
    id?: true;
    diasDesde?: true;
    diasHasta?: true;
    tasaAnual?: true;
};
export type TramoMoraMinAggregateInputType = {
    id?: true;
    diasDesde?: true;
    diasHasta?: true;
    tasaAnual?: true;
    activo?: true;
};
export type TramoMoraMaxAggregateInputType = {
    id?: true;
    diasDesde?: true;
    diasHasta?: true;
    tasaAnual?: true;
    activo?: true;
};
export type TramoMoraCountAggregateInputType = {
    id?: true;
    diasDesde?: true;
    diasHasta?: true;
    tasaAnual?: true;
    activo?: true;
    _all?: true;
};
export type TramoMoraAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TramoMoraWhereInput;
    orderBy?: Prisma.TramoMoraOrderByWithRelationInput | Prisma.TramoMoraOrderByWithRelationInput[];
    cursor?: Prisma.TramoMoraWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | TramoMoraCountAggregateInputType;
    _avg?: TramoMoraAvgAggregateInputType;
    _sum?: TramoMoraSumAggregateInputType;
    _min?: TramoMoraMinAggregateInputType;
    _max?: TramoMoraMaxAggregateInputType;
};
export type GetTramoMoraAggregateType<T extends TramoMoraAggregateArgs> = {
    [P in keyof T & keyof AggregateTramoMora]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTramoMora[P]> : Prisma.GetScalarType<T[P], AggregateTramoMora[P]>;
};
export type TramoMoraGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TramoMoraWhereInput;
    orderBy?: Prisma.TramoMoraOrderByWithAggregationInput | Prisma.TramoMoraOrderByWithAggregationInput[];
    by: Prisma.TramoMoraScalarFieldEnum[] | Prisma.TramoMoraScalarFieldEnum;
    having?: Prisma.TramoMoraScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TramoMoraCountAggregateInputType | true;
    _avg?: TramoMoraAvgAggregateInputType;
    _sum?: TramoMoraSumAggregateInputType;
    _min?: TramoMoraMinAggregateInputType;
    _max?: TramoMoraMaxAggregateInputType;
};
export type TramoMoraGroupByOutputType = {
    id: number;
    diasDesde: number;
    diasHasta: number | null;
    tasaAnual: runtime.Decimal;
    activo: boolean;
    _count: TramoMoraCountAggregateOutputType | null;
    _avg: TramoMoraAvgAggregateOutputType | null;
    _sum: TramoMoraSumAggregateOutputType | null;
    _min: TramoMoraMinAggregateOutputType | null;
    _max: TramoMoraMaxAggregateOutputType | null;
};
export type GetTramoMoraGroupByPayload<T extends TramoMoraGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TramoMoraGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TramoMoraGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TramoMoraGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TramoMoraGroupByOutputType[P]>;
}>>;
export type TramoMoraWhereInput = {
    AND?: Prisma.TramoMoraWhereInput | Prisma.TramoMoraWhereInput[];
    OR?: Prisma.TramoMoraWhereInput[];
    NOT?: Prisma.TramoMoraWhereInput | Prisma.TramoMoraWhereInput[];
    id?: Prisma.IntFilter<"TramoMora"> | number;
    diasDesde?: Prisma.IntFilter<"TramoMora"> | number;
    diasHasta?: Prisma.IntNullableFilter<"TramoMora"> | number | null;
    tasaAnual?: Prisma.DecimalFilter<"TramoMora"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    activo?: Prisma.BoolFilter<"TramoMora"> | boolean;
};
export type TramoMoraOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    diasDesde?: Prisma.SortOrder;
    diasHasta?: Prisma.SortOrderInput | Prisma.SortOrder;
    tasaAnual?: Prisma.SortOrder;
    activo?: Prisma.SortOrder;
};
export type TramoMoraWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.TramoMoraWhereInput | Prisma.TramoMoraWhereInput[];
    OR?: Prisma.TramoMoraWhereInput[];
    NOT?: Prisma.TramoMoraWhereInput | Prisma.TramoMoraWhereInput[];
    diasDesde?: Prisma.IntFilter<"TramoMora"> | number;
    diasHasta?: Prisma.IntNullableFilter<"TramoMora"> | number | null;
    tasaAnual?: Prisma.DecimalFilter<"TramoMora"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    activo?: Prisma.BoolFilter<"TramoMora"> | boolean;
}, "id">;
export type TramoMoraOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    diasDesde?: Prisma.SortOrder;
    diasHasta?: Prisma.SortOrderInput | Prisma.SortOrder;
    tasaAnual?: Prisma.SortOrder;
    activo?: Prisma.SortOrder;
    _count?: Prisma.TramoMoraCountOrderByAggregateInput;
    _avg?: Prisma.TramoMoraAvgOrderByAggregateInput;
    _max?: Prisma.TramoMoraMaxOrderByAggregateInput;
    _min?: Prisma.TramoMoraMinOrderByAggregateInput;
    _sum?: Prisma.TramoMoraSumOrderByAggregateInput;
};
export type TramoMoraScalarWhereWithAggregatesInput = {
    AND?: Prisma.TramoMoraScalarWhereWithAggregatesInput | Prisma.TramoMoraScalarWhereWithAggregatesInput[];
    OR?: Prisma.TramoMoraScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TramoMoraScalarWhereWithAggregatesInput | Prisma.TramoMoraScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"TramoMora"> | number;
    diasDesde?: Prisma.IntWithAggregatesFilter<"TramoMora"> | number;
    diasHasta?: Prisma.IntNullableWithAggregatesFilter<"TramoMora"> | number | null;
    tasaAnual?: Prisma.DecimalWithAggregatesFilter<"TramoMora"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    activo?: Prisma.BoolWithAggregatesFilter<"TramoMora"> | boolean;
};
export type TramoMoraCreateInput = {
    diasDesde: number;
    diasHasta?: number | null;
    tasaAnual: runtime.Decimal | runtime.DecimalJsLike | number | string;
    activo?: boolean;
};
export type TramoMoraUncheckedCreateInput = {
    id?: number;
    diasDesde: number;
    diasHasta?: number | null;
    tasaAnual: runtime.Decimal | runtime.DecimalJsLike | number | string;
    activo?: boolean;
};
export type TramoMoraUpdateInput = {
    diasDesde?: Prisma.IntFieldUpdateOperationsInput | number;
    diasHasta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tasaAnual?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    activo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type TramoMoraUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    diasDesde?: Prisma.IntFieldUpdateOperationsInput | number;
    diasHasta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tasaAnual?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    activo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type TramoMoraCreateManyInput = {
    id?: number;
    diasDesde: number;
    diasHasta?: number | null;
    tasaAnual: runtime.Decimal | runtime.DecimalJsLike | number | string;
    activo?: boolean;
};
export type TramoMoraUpdateManyMutationInput = {
    diasDesde?: Prisma.IntFieldUpdateOperationsInput | number;
    diasHasta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tasaAnual?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    activo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type TramoMoraUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    diasDesde?: Prisma.IntFieldUpdateOperationsInput | number;
    diasHasta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tasaAnual?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    activo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type TramoMoraCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    diasDesde?: Prisma.SortOrder;
    diasHasta?: Prisma.SortOrder;
    tasaAnual?: Prisma.SortOrder;
    activo?: Prisma.SortOrder;
};
export type TramoMoraAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    diasDesde?: Prisma.SortOrder;
    diasHasta?: Prisma.SortOrder;
    tasaAnual?: Prisma.SortOrder;
};
export type TramoMoraMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    diasDesde?: Prisma.SortOrder;
    diasHasta?: Prisma.SortOrder;
    tasaAnual?: Prisma.SortOrder;
    activo?: Prisma.SortOrder;
};
export type TramoMoraMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    diasDesde?: Prisma.SortOrder;
    diasHasta?: Prisma.SortOrder;
    tasaAnual?: Prisma.SortOrder;
    activo?: Prisma.SortOrder;
};
export type TramoMoraSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    diasDesde?: Prisma.SortOrder;
    diasHasta?: Prisma.SortOrder;
    tasaAnual?: Prisma.SortOrder;
};
export type TramoMoraSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    diasDesde?: boolean;
    diasHasta?: boolean;
    tasaAnual?: boolean;
    activo?: boolean;
}, ExtArgs["result"]["tramoMora"]>;
export type TramoMoraSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    diasDesde?: boolean;
    diasHasta?: boolean;
    tasaAnual?: boolean;
    activo?: boolean;
}, ExtArgs["result"]["tramoMora"]>;
export type TramoMoraSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    diasDesde?: boolean;
    diasHasta?: boolean;
    tasaAnual?: boolean;
    activo?: boolean;
}, ExtArgs["result"]["tramoMora"]>;
export type TramoMoraSelectScalar = {
    id?: boolean;
    diasDesde?: boolean;
    diasHasta?: boolean;
    tasaAnual?: boolean;
    activo?: boolean;
};
export type TramoMoraOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "diasDesde" | "diasHasta" | "tasaAnual" | "activo", ExtArgs["result"]["tramoMora"]>;
export type $TramoMoraPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "TramoMora";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        diasDesde: number;
        diasHasta: number | null;
        tasaAnual: runtime.Decimal;
        activo: boolean;
    }, ExtArgs["result"]["tramoMora"]>;
    composites: {};
};
export type TramoMoraGetPayload<S extends boolean | null | undefined | TramoMoraDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TramoMoraPayload, S>;
export type TramoMoraCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TramoMoraFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TramoMoraCountAggregateInputType | true;
};
export interface TramoMoraDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['TramoMora'];
        meta: {
            name: 'TramoMora';
        };
    };
    findUnique<T extends TramoMoraFindUniqueArgs>(args: Prisma.SelectSubset<T, TramoMoraFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TramoMoraClient<runtime.Types.Result.GetResult<Prisma.$TramoMoraPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends TramoMoraFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TramoMoraFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TramoMoraClient<runtime.Types.Result.GetResult<Prisma.$TramoMoraPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends TramoMoraFindFirstArgs>(args?: Prisma.SelectSubset<T, TramoMoraFindFirstArgs<ExtArgs>>): Prisma.Prisma__TramoMoraClient<runtime.Types.Result.GetResult<Prisma.$TramoMoraPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends TramoMoraFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TramoMoraFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TramoMoraClient<runtime.Types.Result.GetResult<Prisma.$TramoMoraPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends TramoMoraFindManyArgs>(args?: Prisma.SelectSubset<T, TramoMoraFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TramoMoraPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends TramoMoraCreateArgs>(args: Prisma.SelectSubset<T, TramoMoraCreateArgs<ExtArgs>>): Prisma.Prisma__TramoMoraClient<runtime.Types.Result.GetResult<Prisma.$TramoMoraPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends TramoMoraCreateManyArgs>(args?: Prisma.SelectSubset<T, TramoMoraCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends TramoMoraCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TramoMoraCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TramoMoraPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends TramoMoraDeleteArgs>(args: Prisma.SelectSubset<T, TramoMoraDeleteArgs<ExtArgs>>): Prisma.Prisma__TramoMoraClient<runtime.Types.Result.GetResult<Prisma.$TramoMoraPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends TramoMoraUpdateArgs>(args: Prisma.SelectSubset<T, TramoMoraUpdateArgs<ExtArgs>>): Prisma.Prisma__TramoMoraClient<runtime.Types.Result.GetResult<Prisma.$TramoMoraPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends TramoMoraDeleteManyArgs>(args?: Prisma.SelectSubset<T, TramoMoraDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends TramoMoraUpdateManyArgs>(args: Prisma.SelectSubset<T, TramoMoraUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends TramoMoraUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TramoMoraUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TramoMoraPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends TramoMoraUpsertArgs>(args: Prisma.SelectSubset<T, TramoMoraUpsertArgs<ExtArgs>>): Prisma.Prisma__TramoMoraClient<runtime.Types.Result.GetResult<Prisma.$TramoMoraPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends TramoMoraCountArgs>(args?: Prisma.Subset<T, TramoMoraCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TramoMoraCountAggregateOutputType> : number>;
    aggregate<T extends TramoMoraAggregateArgs>(args: Prisma.Subset<T, TramoMoraAggregateArgs>): Prisma.PrismaPromise<GetTramoMoraAggregateType<T>>;
    groupBy<T extends TramoMoraGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TramoMoraGroupByArgs['orderBy'];
    } : {
        orderBy?: TramoMoraGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TramoMoraGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTramoMoraGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: TramoMoraFieldRefs;
}
export interface Prisma__TramoMoraClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface TramoMoraFieldRefs {
    readonly id: Prisma.FieldRef<"TramoMora", 'Int'>;
    readonly diasDesde: Prisma.FieldRef<"TramoMora", 'Int'>;
    readonly diasHasta: Prisma.FieldRef<"TramoMora", 'Int'>;
    readonly tasaAnual: Prisma.FieldRef<"TramoMora", 'Decimal'>;
    readonly activo: Prisma.FieldRef<"TramoMora", 'Boolean'>;
}
export type TramoMoraFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TramoMoraSelect<ExtArgs> | null;
    omit?: Prisma.TramoMoraOmit<ExtArgs> | null;
    where: Prisma.TramoMoraWhereUniqueInput;
};
export type TramoMoraFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TramoMoraSelect<ExtArgs> | null;
    omit?: Prisma.TramoMoraOmit<ExtArgs> | null;
    where: Prisma.TramoMoraWhereUniqueInput;
};
export type TramoMoraFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TramoMoraSelect<ExtArgs> | null;
    omit?: Prisma.TramoMoraOmit<ExtArgs> | null;
    where?: Prisma.TramoMoraWhereInput;
    orderBy?: Prisma.TramoMoraOrderByWithRelationInput | Prisma.TramoMoraOrderByWithRelationInput[];
    cursor?: Prisma.TramoMoraWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TramoMoraScalarFieldEnum | Prisma.TramoMoraScalarFieldEnum[];
};
export type TramoMoraFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TramoMoraSelect<ExtArgs> | null;
    omit?: Prisma.TramoMoraOmit<ExtArgs> | null;
    where?: Prisma.TramoMoraWhereInput;
    orderBy?: Prisma.TramoMoraOrderByWithRelationInput | Prisma.TramoMoraOrderByWithRelationInput[];
    cursor?: Prisma.TramoMoraWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TramoMoraScalarFieldEnum | Prisma.TramoMoraScalarFieldEnum[];
};
export type TramoMoraFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TramoMoraSelect<ExtArgs> | null;
    omit?: Prisma.TramoMoraOmit<ExtArgs> | null;
    where?: Prisma.TramoMoraWhereInput;
    orderBy?: Prisma.TramoMoraOrderByWithRelationInput | Prisma.TramoMoraOrderByWithRelationInput[];
    cursor?: Prisma.TramoMoraWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TramoMoraScalarFieldEnum | Prisma.TramoMoraScalarFieldEnum[];
};
export type TramoMoraCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TramoMoraSelect<ExtArgs> | null;
    omit?: Prisma.TramoMoraOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TramoMoraCreateInput, Prisma.TramoMoraUncheckedCreateInput>;
};
export type TramoMoraCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.TramoMoraCreateManyInput | Prisma.TramoMoraCreateManyInput[];
    skipDuplicates?: boolean;
};
export type TramoMoraCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TramoMoraSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TramoMoraOmit<ExtArgs> | null;
    data: Prisma.TramoMoraCreateManyInput | Prisma.TramoMoraCreateManyInput[];
    skipDuplicates?: boolean;
};
export type TramoMoraUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TramoMoraSelect<ExtArgs> | null;
    omit?: Prisma.TramoMoraOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TramoMoraUpdateInput, Prisma.TramoMoraUncheckedUpdateInput>;
    where: Prisma.TramoMoraWhereUniqueInput;
};
export type TramoMoraUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.TramoMoraUpdateManyMutationInput, Prisma.TramoMoraUncheckedUpdateManyInput>;
    where?: Prisma.TramoMoraWhereInput;
    limit?: number;
};
export type TramoMoraUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TramoMoraSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TramoMoraOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TramoMoraUpdateManyMutationInput, Prisma.TramoMoraUncheckedUpdateManyInput>;
    where?: Prisma.TramoMoraWhereInput;
    limit?: number;
};
export type TramoMoraUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TramoMoraSelect<ExtArgs> | null;
    omit?: Prisma.TramoMoraOmit<ExtArgs> | null;
    where: Prisma.TramoMoraWhereUniqueInput;
    create: Prisma.XOR<Prisma.TramoMoraCreateInput, Prisma.TramoMoraUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.TramoMoraUpdateInput, Prisma.TramoMoraUncheckedUpdateInput>;
};
export type TramoMoraDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TramoMoraSelect<ExtArgs> | null;
    omit?: Prisma.TramoMoraOmit<ExtArgs> | null;
    where: Prisma.TramoMoraWhereUniqueInput;
};
export type TramoMoraDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TramoMoraWhereInput;
    limit?: number;
};
export type TramoMoraDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TramoMoraSelect<ExtArgs> | null;
    omit?: Prisma.TramoMoraOmit<ExtArgs> | null;
};
