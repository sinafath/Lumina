import { cn } from "@/ui/lib/utils";
import type { ComponentProps } from "react";

function DetailSectionContainer({
    className = "",
    ...props
}: ComponentProps<"section">) {
    return (
        <section
            className={cn("flex w-full flex-col border border-gray-400", className)}
            {...props}
        />
    );
}

export default DetailSectionContainer;
