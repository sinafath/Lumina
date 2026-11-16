"use client";

import {
    useCallback,
    useEffect,
    useRef,
    useTransition,
    type ReactNode,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
    useForm,
    FormProvider,
    type DefaultValues,
    type FieldValues,
    type Resolver,
    type UseFormReturn,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import qs from "qs";
import { FormAppProvider } from "./FormAppContext";

const defaultResetPaginationKeys = ["page"];

function searchParamsToValues<
    TSchema extends z.ZodType<any, any, any>,
    TValues extends FieldValues = z.input<TSchema>
>(
    searchParams: URLSearchParams,
    schema: TSchema
) {
    const queryString = searchParams.toString();
    const parsed = qs.parse(queryString, { ignoreQueryPrefix: true });
    const result = schema.safeParse(parsed);
    if (result.success) {
        return result.data as DefaultValues<TValues>;
    }

    return {} as DefaultValues<TValues>;
}

interface FormUrlProps<
    TSchema extends z.ZodType<any, any, any>,
    TOutputSchema extends z.ZodType<any, any, any>,
    TValues extends FieldValues = z.input<TSchema>,
    TOutput = z.output<TOutputSchema>
> {
    /** URL → form (input schema, e.g. with z.coerce.date()) */
    schema: TSchema;
    /** form → URL (output schema, e.g. Date → string) */
    outputSchema?: TOutputSchema;
    children: ReactNode | ((form: UseFormReturn<TValues>) => ReactNode);
    className?: string;
    navigationMethod?: "replace" | "push";
    syncOnChange?: boolean;
    onUrlUpdate?: (values: TOutput) => void;
    scroll?: boolean;
    defaultPathname?: string;
    resetPaginationKeys?: readonly string[];
}

export function FormUrl<
    TSchema extends z.ZodType<any, any, any>,
    TOutputSchema extends z.ZodType<any, any, any>,
    TValues extends FieldValues = z.input<TSchema>,
    TOutput = z.output<TOutputSchema>
>({
    schema,
    outputSchema,
    children,
    className,
    navigationMethod = "replace",
    syncOnChange = false,
    onUrlUpdate,
    scroll = false,
    defaultPathname,
    resetPaginationKeys = defaultResetPaginationKeys,
}: FormUrlProps<TSchema, TOutputSchema, TValues, TOutput>) {
    const router = useRouter();
    const pathnameFromRouter = usePathname();
    const pathname = defaultPathname ?? pathnameFromRouter;
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();

    const form = useForm<TValues>({
        resolver: zodResolver(schema) as unknown as Resolver<TValues>,
        defaultValues: searchParamsToValues(searchParams, schema) as DefaultValues<TValues>,
        mode: "onBlur",
    });

    const lastSyncedQueryRef = useRef(searchParams.toString());

    const toUrlValues = useCallback(
        (values: unknown): TOutput => {
            if (!outputSchema) return values as TOutput;
            const parsed = outputSchema.safeParse(values);
            if (parsed.success) return parsed.data as TOutput;
            return values as TOutput;
        },
        [outputSchema]
    );

    const applyToUrl = useCallback((parsedOutput: TOutput) => {
        const queryString = qs.stringify(parsedOutput, {

            skipNulls: true,
            arrayFormat: "repeat",
            filter: (key, value) => {
                if (resetPaginationKeys.includes(key)) return undefined;
                if (value === "") return undefined;
                return value;
            },
        });
        lastSyncedQueryRef.current = queryString;
        const targetUrl = queryString ? `${pathname}?${queryString}` : pathname;
        startTransition(() => {
            router[navigationMethod](targetUrl, { scroll });
            onUrlUpdate?.(parsedOutput);
        });
    }, [pathname, navigationMethod, router, scroll, onUrlUpdate, resetPaginationKeys]);

    const onSubmit = form.handleSubmit((values) => {
        applyToUrl(toUrlValues(values));
    });

    useEffect(() => {
        if (!syncOnChange) return;
        let handler: NodeJS.Timeout;
        const subscription = form.watch((_, { name, type }) => {
            if (type === "change" && name) {
                clearTimeout(handler);
                handler = setTimeout(() => {
                    const values = form.getValues();
                    applyToUrl(toUrlValues(values));
                }, 300);
            }
        });
        return () => {
            clearTimeout(handler);
            subscription.unsubscribe();
        };
    }, [form, syncOnChange, applyToUrl, toUrlValues]);

    useEffect(() => {
        const currentQuery = searchParams.toString();
        if (currentQuery === lastSyncedQueryRef.current) return;
        const currentUrlValues = searchParamsToValues<TSchema, TValues>(searchParams, schema);
        form.reset(currentUrlValues, {
            keepDirtyValues: true,
            keepErrors: true,
            keepTouched: true,
            keepIsValid: true,
            keepDefaultValues: false
        });
    }, [searchParams, form, schema]);

    return (
        <FormProvider {...form}>
            <FormAppProvider isPending={isPending}>
                <form onSubmit={onSubmit} noValidate className={className}>
                    {typeof children === "function" ? children(form) : children}
                </form>
            </FormAppProvider>
        </FormProvider>
    );
}
