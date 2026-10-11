import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

function DetailArticle({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"article">) {
    return (
        <article
            className={cn(
                "flex w-full flex-col gap-1 p-3 md:border-[#AAA] lg:px-4",
                className,
            )}
            {...props}
        />
    );
}

export default DetailArticle;
