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
import { z } from "zod";
import { buildFormUrl } from "./formUrlUtils";

interface FormUrlPushProps<TValues extends FieldValues> {
    to: string;
    outputSchema: z.ZodType;
    children: ReactNode;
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

        router.push(buildFormUrl(to, parsedOutput.data).url);
    });

    return (
        <FormProvider {...form}>
            <form onSubmit={onSubmit} noValidate className={className}>
                {children}
            </form>
        </FormProvider>
    );
}

export default FormUrlPush;
