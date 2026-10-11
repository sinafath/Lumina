import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

function DetailSectionContainer({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"section">) {
    return (
        <section
            className={cn("flex w-full flex-col border border-[#AAA]", className)}
            {...props}
        />
    );
}

export default DetailSectionContainer;
