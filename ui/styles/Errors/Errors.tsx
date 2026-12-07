import { cn } from "@/ui/lib/utils";
import type { ComponentProps } from "react";

function ErrorPage({ className = "", ...props }: ComponentProps<"main">) {
    return (
        <main
            className={cn("flex h-84 w-full items-center justify-center", className)}
            {...props}
        />
    );
}

function ErrorPanel({ className = "", ...props }: ComponentProps<"section">) {
    return (
        <section
            className={cn(
                "flex h-full w-full flex-col items-center justify-center border border-gray-400 p-8 text-center text-white shadow-xl sm:p-10",
                className,
            )}
            {...props}
        />
    );
}

function ErrorEyebrow({ className = "", ...props }: ComponentProps<"p">) {
    return (
        <p
            className={cn(
                "mb-3 text-sm font-medium uppercase tracking-[0.2em] text-white/60",
                className,
            )}
            {...props}
        />
    );
}

function ErrorTitle({ className = "", ...props }: ComponentProps<"h1">) {
    return (
        <h1
            className={cn("mb-3 text-2xl font-semibold sm:text-3xl", className)}
            {...props}
        />
    );
}

function ErrorDescription({ className = "", ...props }: ComponentProps<"p">) {
    return (
        <p
            className={cn("mb-8 text-sm leading-6 text-white/70 sm:text-base", className)}
            {...props}
        />
    );
}

export {
    ErrorDescription,
    ErrorEyebrow,
    ErrorPanel,
    ErrorTitle,
    ErrorPage
};

export default ErrorPage;