"use client";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import {
    FormProvider,
    useForm,
} from "react-hook-form";
import { cn } from "cn";
import { FormAppProvider } from "@/ui/components/Form/FormAppContext";
import buildFormUrl from "@/ui/components/Form/buildFormUrl";
import { searchOutputSchema } from "../../../database/lib/schema/searchSchema";

interface FormHomePageProps {
    children: ReactNode;
    className?: string;
}
const homePageFormStyle = cn(
    "flex w-full flex-col gap-3 border-b border-gray-400 bg-gray-900 p-3",
    "md:border-e",
    "lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4" 
);
function HomeSearchForm({
    children,
    className,
}: FormHomePageProps) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const form = useForm();
    const onSubmit = form.handleSubmit((values) => {
        form.clearErrors("root.outputSchema");
        try {
            const parsedOutput = searchOutputSchema.safeParse(values);
            if (!parsedOutput.success) {
                for (const issue of parsedOutput.error.issues) {
                    const field = issue.path.join(".");
                    form.setError(
                        field ? field : "root.outputSchema",
                        {
                            type: "outputSchema",
                            message: issue.message,
                        }
                    );
                }
                return;
            }
            const url = buildFormUrl("search", parsedOutput.data).url;
            startTransition(() => {
                router.push(url);
            })

        } catch {
            form.setError("root.outputSchema", {
                type: "submit",
                message: "Something went wrong. Please try again.",
            });
        };
    })
    return (
        <FormAppProvider isPending={isPending}>
            <FormProvider {...form}>
                <form
                    onSubmit={onSubmit}
                    noValidate
                    className={cn(homePageFormStyle, className)}
                >
                    {children}
                </form>
            </FormProvider>
        </FormAppProvider>
    );
}
export {homePageFormStyle}

export default HomeSearchForm;
