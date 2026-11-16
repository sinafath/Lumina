"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
    FormProvider,
    useForm,
    type DefaultValues,
    type FieldValues,
    type Path,
    type UseFormReturn,
} from "react-hook-form";
import qs from "qs";
import { z } from "zod";

interface FormUrlPushProps<TValues extends FieldValues> {
    to: string;
    outputSchema: z.ZodType;
    children: ReactNode | ((form: UseFormReturn<TValues>) => ReactNode);
    className?: string;
    defaultValues?: DefaultValues<TValues>;
}

export function FormUrlPush<TValues extends FieldValues = FieldValues>({
    to,
    outputSchema,
    children,
    className,
    defaultValues,
}: FormUrlPushProps<TValues>) {
    const router = useRouter();
    const form = useForm<TValues>({ defaultValues });

    const onSubmit = form.handleSubmit((values) => {
        form.clearErrors();
        const parsedOutput = outputSchema.safeParse(values);
        if (!parsedOutput.success) {
            for (const issue of parsedOutput.error.issues) {
                const field = issue.path.join(".");
                form.setError(field ? (field as Path<TValues>) : "root.outputSchema", {
                    type: "outputSchema",
                    message: issue.message,
                });
            }
            return;
        }

        const queryString = qs.stringify(parsedOutput.data, {
            skipNulls: true,
            arrayFormat: "repeat",
            filter: (_, value) => (value === "" ? undefined : value),
        });
        const targetUrl = queryString ? `${to}?${queryString}` : to;

        router.push(targetUrl);
    });

    return (
        <FormProvider {...form}>
            <form onSubmit={onSubmit} noValidate className={className}>
                {typeof children === "function" ? children(form) : children}
            </form>
        </FormProvider>
    );
}

export default FormUrlPush;
