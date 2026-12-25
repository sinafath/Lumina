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
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormAppProvider } from "./FormAppContext";
import { buildFormUrl } from "./buildFormUrl";
import searchParamsToValues from "../../../database/lib/searchParamsToValues";

const defaultResetPaginationKeys = ["page"];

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
    children: ReactNode;
    className?: string;
    navigationMethod?: "replace" | "push";
    syncOnChange?: boolean;
    onUrlUpdate?: (values: TOutput) => void;
    scroll?: boolean;
    defaultPathname?: string;
    submitPathname?: string;
    defaultSubmitValues?: Partial<z.input<TOutputSchema>>;
    resetPaginationKeys?: readonly string[];
}

 function FormUrl<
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
    submitPathname,
    defaultSubmitValues,
    resetPaginationKeys = defaultResetPaginationKeys,
}: FormUrlProps<TSchema, TOutputSchema, TValues, TOutput>) {
    const router = useRouter();
    const pathnameFromRouter = usePathname();
    const pathname = defaultPathname ?? pathnameFromRouter;
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();

    const form = useForm<TValues>({
        resolver: zodResolver(schema) as unknown as Resolver<TValues>,
        defaultValues: (() => {
            try {
                return searchParamsToValues(searchParams, schema) as DefaultValues<TValues>;
            } catch {
                return {} as DefaultValues<TValues>;
            }
        })(),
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

    const applyToUrl = useCallback((
        parsedOutput: TOutput,
        targetPathname = pathname,
    ) => {
        const { queryString, url: targetUrl } = buildFormUrl(
            targetPathname,
            parsedOutput,
            resetPaginationKeys,
        );
        lastSyncedQueryRef.current = queryString;
        startTransition(() => {
            router[navigationMethod](targetUrl, { scroll });
            onUrlUpdate?.(parsedOutput);
        });
    }, [pathname, navigationMethod, router, scroll, onUrlUpdate, resetPaginationKeys]);

    const onSubmit = form.handleSubmit((values) => {
        const submitValues: Record<string, unknown> = { ...values };
        Object.entries(defaultSubmitValues ?? {}).forEach(([key, value]) => {
            if (submitValues[key] === undefined) {
                submitValues[key] = value;
            }
        });

        applyToUrl(
            toUrlValues(submitValues),
            submitPathname ?? pathname,
        );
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
        let currentUrlValues: TValues;
        try {
            currentUrlValues = searchParamsToValues<TSchema, TValues>(searchParams, schema);
        } catch {
            return;
        }
        form.reset(currentUrlValues  as DefaultValues<TValues>, {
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
                    {children}
                </form>
            </FormAppProvider>
        </FormProvider>
    );
}
export default FormUrl