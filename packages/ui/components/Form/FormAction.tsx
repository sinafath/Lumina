"use client";

import {
    useEffect,
    useRef,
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
    type Path,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormAppProvider } from "./FormAppContext";
import { toast } from "sonner";
import { useDictionary } from "@/ui/lib/hooks/useDictionary";

type ErrorResult = {
    success: false;
    code?: code;
    error: string;
    fieldErrors?: Record<string, string[]>;
};
type code =
    | "RATE_LIMITED"
    | "EMAIL_TAKEN"
    | "INVALID_INPUT"
    | "UNEXPECTED"
    | "INVALID_CREDENTIALS" | "USER_NOT_FOUND"
type ActionResult<TData = unknown> =
    | { success: true; data?: TData, message?: string }
    | ErrorResult;
type ActionResultPromise = Promise<ActionResult>;
type ErrorPromise = Promise<ErrorResult>;

function FormAction<
    TSchema extends z.ZodType<any, any, any>,
    TData = unknown
>({
    schema,
    initialValues,
    action,
    children,
    onSuccess,
    className,
}: {
    className?: string;
    schema: TSchema;
    initialValues?: DefaultValues<z.infer<typeof schema>>;
    action: (
        values: z.output<TSchema>
    ) => Promise<ActionResult<TData>>;
    children: ReactNode;
    onSuccess?: (data?: TData, form?: UseFormReturn<z.infer<typeof schema>>) => void;
}) {
    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema) as Resolver<z.infer<typeof schema>, any>,
        defaultValues: initialValues,
        mode: "onBlur",
        reValidateMode: "onChange"
    });
    const { dictionary: { common: { tooManyAttempts },
        auth: { error: {
            unexpected,
            invalidCredentials
        } } } } = useDictionary()

    const [isPending, startTransition] = useTransition();
    const [serverError, setServerError] = useState<string | null>(null);
    const submittingRef = useRef(false);

    useEffect(() => {
        const subscription = form.watch(() => {
            setServerError((prev) => (prev !== null ? null : prev));
        });
        return () => subscription.unsubscribe();
    }, [form]);

    const onSubmit = form.handleSubmit((values) => {
        if (submittingRef.current) return;
        submittingRef.current = true;
        startTransition(async () => {
            setServerError(null);
            try {
                const result = await action(values as unknown as z.output<TSchema>);
                if (!result.success) {
                    setServerError(result.error);
                    if (result.fieldErrors) {
                        for (const [key, messages] of Object.entries(result.fieldErrors)) {
                            if (messages?.[0]) {
                                form.setError(key as Path<z.infer<typeof schema>>, {
                                    type: "server",
                                    message: messages[0],
                                });
                            }
                        }
                    }
                    if (result.code === "RATE_LIMITED") {
                        toast.error(tooManyAttempts)
                    }
                    if (result.code === "UNEXPECTED") {
                        toast.error(unexpected)
                    }
                    if (result.code === "INVALID_CREDENTIALS") {
                        toast.error(invalidCredentials)
                    }
                    return;
                }
                if (result.message) toast.success(result.message)
                onSuccess?.(result.data, form);
            } catch (err) {

                setServerError(
                    err instanceof Error ? err.message : "Something went wrong"
                );
            } finally {
                submittingRef.current = false;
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


export { type ActionResult, type code, FormAction, type ActionResultPromise, type ErrorResult, type ErrorPromise }