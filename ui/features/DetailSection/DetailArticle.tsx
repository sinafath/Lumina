import { cn } from "@/ui/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

type Gap = 1 | 2 | 3 | 4 | 5 | 6 

type DetailArticleProps = ComponentPropsWithoutRef<"article"> & {
    gap?: Gap;
};

const gapClasses: Record<Gap, string> = {
    1: "gap-1",
    2: "gap-2",
    3: "gap-3",
    4: "gap-4",
    5: "gap-5",
    6: "gap-6",
};

function DetailArticle({
    gap = 1,
    className = "",
    ...props
}: DetailArticleProps) {
    return (
        <article
            className={cn(
                "flex w-full flex-col p-3 md:border-gray-400 lg:px-4",
                gapClasses[gap],
                className,
            )}
            {...props}
        />
    );
}

export default DetailArticle;
