"use client";

import {
    useEffect,
    useState,
    useTransition,
    type ReactNode,
} from "react";
import {
    useForm,
    FormProvider,
    type UseFormReturn,
    type Resolver,
    type DefaultValues,
    type FieldValues,
    type Path,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormAppProvider } from "./FormAppContext";

export type ActionResult<TData = unknown> =
    | { success: true; data?: TData }
    | {
        success: false;
        error: string;
        fieldErrors?: Record<string, string[]>;
    };

export type FormActionType<TValues, TData = unknown> = (
    values: TValues
) => Promise<ActionResult<TData>>;

interface FormProps<
    TSchema extends z.ZodType<any, any, any>,
    TValues extends FieldValues = z.input<TSchema>,
    TOutput = z.output<TSchema>,
    TData = unknown
> {
    className?: string;
    schema: TSchema;
    initialValues?: DefaultValues<TValues>;
    action: FormActionType<TOutput, TData>;
    children: ReactNode;
    onSuccess?: (data?: TData, form?: UseFormReturn<TValues>) => void;
}

export function FormAction<
    TSchema extends z.ZodType<any, any, any>,
    TValues extends FieldValues = z.input<TSchema>,
    TOutput = z.output<TSchema>,
    TData = unknown
>({
    schema,
    initialValues,
    action,
    children,
    onSuccess,
    className,
}: FormProps<TSchema, TValues, TOutput, TData>) {
    const form = useForm<TValues>({
        resolver: zodResolver(schema) as unknown as Resolver<TValues>,
        defaultValues: initialValues,
        mode: "onBlur",
        reValidateMode: "onChange"
    });

    const [isPending, startTransition] = useTransition();
    const [serverError, setServerError] = useState<string | null>(null);

    useEffect(() => {
        const subscription = form.watch(() => {
            setServerError((prev) => (prev !== null ? null : prev));
        });
        return () => subscription.unsubscribe();
    }, [form]);

    const onSubmit = form.handleSubmit((values) => {
        if (isPending) return;
        startTransition(async () => {
            setServerError(null);
            try {
                const result = await action(values as unknown as TOutput);
                if (!result.success) {
                    setServerError(result.error);
                    if (result.fieldErrors) {
                        for (const [key, messages] of Object.entries(result.fieldErrors)) {
                            if (messages?.[0]) {
                                form.setError(key as Path<TValues>, {
                                    type: "server",
                                    message: messages[0],
                                });
                            }
                        }
                    }
                    return;
                }
                onSuccess?.(result.data, form);
            } catch (err) {
                setServerError(
                    err instanceof Error ? err.message : "Something went wrong"
                );
            }
        });
    });

    return (
        <FormProvider {...form}>
            <FormAppProvider
                isPending={isPending}
                serverError={serverError}
                setServerError={setServerError} >
                <form onSubmit={onSubmit} noValidate className={className}>
                    {children}
                </form>
            </FormAppProvider>
        </FormProvider>
    );
}
