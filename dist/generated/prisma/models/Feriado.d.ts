import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FeriadoModel = runtime.Types.Result.DefaultSelection<Prisma.$FeriadoPayload>;
export type AggregateFeriado = {
    _count: FeriadoCountAggregateOutputType | null;
    _avg: FeriadoAvgAggregateOutputType | null;
    _sum: FeriadoSumAggregateOutputType | null;
    _min: FeriadoMinAggregateOutputType | null;
    _max: FeriadoMaxAggregateOutputType | null;
};
export type FeriadoAvgAggregateOutputType = {
    id: number | null;
};
export type FeriadoSumAggregateOutputType = {
    id: number | null;
};
export type FeriadoMinAggregateOutputType = {
    id: number | null;
    fecha: Date | null;
    descripcion: string | null;
};
export type FeriadoMaxAggregateOutputType = {
    id: number | null;
    fecha: Date | null;
    descripcion: string | null;
};
export type FeriadoCountAggregateOutputType = {
    id: number;
    fecha: number;
    descripcion: number;
    _all: number;
};
export type FeriadoAvgAggregateInputType = {
    id?: true;
};
export type FeriadoSumAggregateInputType = {
    id?: true;
};
export type FeriadoMinAggregateInputType = {
    id?: true;
    fecha?: true;
    descripcion?: true;
};
export type FeriadoMaxAggregateInputType = {
    id?: true;
    fecha?: true;
    descripcion?: true;
};
export type FeriadoCountAggregateInputType = {
    id?: true;
    fecha?: true;
    descripcion?: true;
    _all?: true;
};
export type FeriadoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FeriadoWhereInput;
    orderBy?: Prisma.FeriadoOrderByWithRelationInput | Prisma.FeriadoOrderByWithRelationInput[];
    cursor?: Prisma.FeriadoWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FeriadoCountAggregateInputType;
    _avg?: FeriadoAvgAggregateInputType;
    _sum?: FeriadoSumAggregateInputType;
    _min?: FeriadoMinAggregateInputType;
    _max?: FeriadoMaxAggregateInputType;
};
export type GetFeriadoAggregateType<T extends FeriadoAggregateArgs> = {
    [P in keyof T & keyof AggregateFeriado]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFeriado[P]> : Prisma.GetScalarType<T[P], AggregateFeriado[P]>;
};
export type FeriadoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FeriadoWhereInput;
    orderBy?: Prisma.FeriadoOrderByWithAggregationInput | Prisma.FeriadoOrderByWithAggregationInput[];
    by: Prisma.FeriadoScalarFieldEnum[] | Prisma.FeriadoScalarFieldEnum;
    having?: Prisma.FeriadoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FeriadoCountAggregateInputType | true;
    _avg?: FeriadoAvgAggregateInputType;
    _sum?: FeriadoSumAggregateInputType;
    _min?: FeriadoMinAggregateInputType;
    _max?: FeriadoMaxAggregateInputType;
};
export type FeriadoGroupByOutputType = {
    id: number;
    fecha: Date;
    descripcion: string;
    _count: FeriadoCountAggregateOutputType | null;
    _avg: FeriadoAvgAggregateOutputType | null;
    _sum: FeriadoSumAggregateOutputType | null;
    _min: FeriadoMinAggregateOutputType | null;
    _max: FeriadoMaxAggregateOutputType | null;
};
export type GetFeriadoGroupByPayload<T extends FeriadoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FeriadoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FeriadoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FeriadoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FeriadoGroupByOutputType[P]>;
}>>;
export type FeriadoWhereInput = {
    AND?: Prisma.FeriadoWhereInput | Prisma.FeriadoWhereInput[];
    OR?: Prisma.FeriadoWhereInput[];
    NOT?: Prisma.FeriadoWhereInput | Prisma.FeriadoWhereInput[];
    id?: Prisma.IntFilter<"Feriado"> | number;
    fecha?: Prisma.DateTimeFilter<"Feriado"> | Date | string;
    descripcion?: Prisma.StringFilter<"Feriado"> | string;
};
export type FeriadoOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
};
export type FeriadoWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    fecha?: Date | string;
    AND?: Prisma.FeriadoWhereInput | Prisma.FeriadoWhereInput[];
    OR?: Prisma.FeriadoWhereInput[];
    NOT?: Prisma.FeriadoWhereInput | Prisma.FeriadoWhereInput[];
    descripcion?: Prisma.StringFilter<"Feriado"> | string;
}, "id" | "fecha">;
export type FeriadoOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
    _count?: Prisma.FeriadoCountOrderByAggregateInput;
    _avg?: Prisma.FeriadoAvgOrderByAggregateInput;
    _max?: Prisma.FeriadoMaxOrderByAggregateInput;
    _min?: Prisma.FeriadoMinOrderByAggregateInput;
    _sum?: Prisma.FeriadoSumOrderByAggregateInput;
};
export type FeriadoScalarWhereWithAggregatesInput = {
    AND?: Prisma.FeriadoScalarWhereWithAggregatesInput | Prisma.FeriadoScalarWhereWithAggregatesInput[];
    OR?: Prisma.FeriadoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FeriadoScalarWhereWithAggregatesInput | Prisma.FeriadoScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Feriado"> | number;
    fecha?: Prisma.DateTimeWithAggregatesFilter<"Feriado"> | Date | string;
    descripcion?: Prisma.StringWithAggregatesFilter<"Feriado"> | string;
};
export type FeriadoCreateInput = {
    fecha: Date | string;
    descripcion: string;
};
export type FeriadoUncheckedCreateInput = {
    id?: number;
    fecha: Date | string;
    descripcion: string;
};
export type FeriadoUpdateInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    descripcion?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FeriadoUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    descripcion?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FeriadoCreateManyInput = {
    id?: number;
    fecha: Date | string;
    descripcion: string;
};
export type FeriadoUpdateManyMutationInput = {
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    descripcion?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FeriadoUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    descripcion?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FeriadoCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
};
export type FeriadoAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type FeriadoMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
};
export type FeriadoMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
};
export type FeriadoSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type FeriadoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    fecha?: boolean;
    descripcion?: boolean;
}, ExtArgs["result"]["feriado"]>;
export type FeriadoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    fecha?: boolean;
    descripcion?: boolean;
}, ExtArgs["result"]["feriado"]>;
export type FeriadoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    fecha?: boolean;
    descripcion?: boolean;
}, ExtArgs["result"]["feriado"]>;
export type FeriadoSelectScalar = {
    id?: boolean;
    fecha?: boolean;
    descripcion?: boolean;
};
export type FeriadoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "fecha" | "descripcion", ExtArgs["result"]["feriado"]>;
export type $FeriadoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Feriado";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        fecha: Date;
        descripcion: string;
    }, ExtArgs["result"]["feriado"]>;
    composites: {};
};
export type FeriadoGetPayload<S extends boolean | null | undefined | FeriadoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FeriadoPayload, S>;
export type FeriadoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FeriadoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FeriadoCountAggregateInputType | true;
};
export interface FeriadoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Feriado'];
        meta: {
            name: 'Feriado';
        };
    };
    findUnique<T extends FeriadoFindUniqueArgs>(args: Prisma.SelectSubset<T, FeriadoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FeriadoClient<runtime.Types.Result.GetResult<Prisma.$FeriadoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FeriadoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FeriadoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FeriadoClient<runtime.Types.Result.GetResult<Prisma.$FeriadoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FeriadoFindFirstArgs>(args?: Prisma.SelectSubset<T, FeriadoFindFirstArgs<ExtArgs>>): Prisma.Prisma__FeriadoClient<runtime.Types.Result.GetResult<Prisma.$FeriadoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FeriadoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FeriadoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FeriadoClient<runtime.Types.Result.GetResult<Prisma.$FeriadoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FeriadoFindManyArgs>(args?: Prisma.SelectSubset<T, FeriadoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FeriadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FeriadoCreateArgs>(args: Prisma.SelectSubset<T, FeriadoCreateArgs<ExtArgs>>): Prisma.Prisma__FeriadoClient<runtime.Types.Result.GetResult<Prisma.$FeriadoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FeriadoCreateManyArgs>(args?: Prisma.SelectSubset<T, FeriadoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FeriadoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FeriadoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FeriadoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FeriadoDeleteArgs>(args: Prisma.SelectSubset<T, FeriadoDeleteArgs<ExtArgs>>): Prisma.Prisma__FeriadoClient<runtime.Types.Result.GetResult<Prisma.$FeriadoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FeriadoUpdateArgs>(args: Prisma.SelectSubset<T, FeriadoUpdateArgs<ExtArgs>>): Prisma.Prisma__FeriadoClient<runtime.Types.Result.GetResult<Prisma.$FeriadoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FeriadoDeleteManyArgs>(args?: Prisma.SelectSubset<T, FeriadoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FeriadoUpdateManyArgs>(args: Prisma.SelectSubset<T, FeriadoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FeriadoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FeriadoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FeriadoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FeriadoUpsertArgs>(args: Prisma.SelectSubset<T, FeriadoUpsertArgs<ExtArgs>>): Prisma.Prisma__FeriadoClient<runtime.Types.Result.GetResult<Prisma.$FeriadoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FeriadoCountArgs>(args?: Prisma.Subset<T, FeriadoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FeriadoCountAggregateOutputType> : number>;
    aggregate<T extends FeriadoAggregateArgs>(args: Prisma.Subset<T, FeriadoAggregateArgs>): Prisma.PrismaPromise<GetFeriadoAggregateType<T>>;
    groupBy<T extends FeriadoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FeriadoGroupByArgs['orderBy'];
    } : {
        orderBy?: FeriadoGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FeriadoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFeriadoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FeriadoFieldRefs;
}
export interface Prisma__FeriadoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FeriadoFieldRefs {
    readonly id: Prisma.FieldRef<"Feriado", 'Int'>;
    readonly fecha: Prisma.FieldRef<"Feriado", 'DateTime'>;
    readonly descripcion: Prisma.FieldRef<"Feriado", 'String'>;
}
export type FeriadoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FeriadoSelect<ExtArgs> | null;
    omit?: Prisma.FeriadoOmit<ExtArgs> | null;
    where: Prisma.FeriadoWhereUniqueInput;
};
export type FeriadoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FeriadoSelect<ExtArgs> | null;
    omit?: Prisma.FeriadoOmit<ExtArgs> | null;
    where: Prisma.FeriadoWhereUniqueInput;
};
export type FeriadoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FeriadoSelect<ExtArgs> | null;
    omit?: Prisma.FeriadoOmit<ExtArgs> | null;
    where?: Prisma.FeriadoWhereInput;
    orderBy?: Prisma.FeriadoOrderByWithRelationInput | Prisma.FeriadoOrderByWithRelationInput[];
    cursor?: Prisma.FeriadoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FeriadoScalarFieldEnum | Prisma.FeriadoScalarFieldEnum[];
};
export type FeriadoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FeriadoSelect<ExtArgs> | null;
    omit?: Prisma.FeriadoOmit<ExtArgs> | null;
    where?: Prisma.FeriadoWhereInput;
    orderBy?: Prisma.FeriadoOrderByWithRelationInput | Prisma.FeriadoOrderByWithRelationInput[];
    cursor?: Prisma.FeriadoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FeriadoScalarFieldEnum | Prisma.FeriadoScalarFieldEnum[];
};
export type FeriadoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FeriadoSelect<ExtArgs> | null;
    omit?: Prisma.FeriadoOmit<ExtArgs> | null;
    where?: Prisma.FeriadoWhereInput;
    orderBy?: Prisma.FeriadoOrderByWithRelationInput | Prisma.FeriadoOrderByWithRelationInput[];
    cursor?: Prisma.FeriadoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FeriadoScalarFieldEnum | Prisma.FeriadoScalarFieldEnum[];
};
export type FeriadoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FeriadoSelect<ExtArgs> | null;
    omit?: Prisma.FeriadoOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FeriadoCreateInput, Prisma.FeriadoUncheckedCreateInput>;
};
export type FeriadoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FeriadoCreateManyInput | Prisma.FeriadoCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FeriadoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FeriadoSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FeriadoOmit<ExtArgs> | null;
    data: Prisma.FeriadoCreateManyInput | Prisma.FeriadoCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FeriadoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FeriadoSelect<ExtArgs> | null;
    omit?: Prisma.FeriadoOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FeriadoUpdateInput, Prisma.FeriadoUncheckedUpdateInput>;
    where: Prisma.FeriadoWhereUniqueInput;
};
export type FeriadoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FeriadoUpdateManyMutationInput, Prisma.FeriadoUncheckedUpdateManyInput>;
    where?: Prisma.FeriadoWhereInput;
    limit?: number;
};
export type FeriadoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FeriadoSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FeriadoOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FeriadoUpdateManyMutationInput, Prisma.FeriadoUncheckedUpdateManyInput>;
    where?: Prisma.FeriadoWhereInput;
    limit?: number;
};
export type FeriadoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FeriadoSelect<ExtArgs> | null;
    omit?: Prisma.FeriadoOmit<ExtArgs> | null;
    where: Prisma.FeriadoWhereUniqueInput;
    create: Prisma.XOR<Prisma.FeriadoCreateInput, Prisma.FeriadoUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FeriadoUpdateInput, Prisma.FeriadoUncheckedUpdateInput>;
};
export type FeriadoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FeriadoSelect<ExtArgs> | null;
    omit?: Prisma.FeriadoOmit<ExtArgs> | null;
    where: Prisma.FeriadoWhereUniqueInput;
};
export type FeriadoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FeriadoWhereInput;
    limit?: number;
};
export type FeriadoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FeriadoSelect<ExtArgs> | null;
    omit?: Prisma.FeriadoOmit<ExtArgs> | null;
};
