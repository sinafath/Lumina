import { cn } from "@/ui/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

function DetailSectionContainer({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"section">) {
    return (
        <section
            className={cn("flex w-full flex-col border border-gray-400", className)}
            {...props}
        />
    );
}

export default DetailSectionContainer;
