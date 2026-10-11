import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

function GalleryContainer({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn(
                "relative flex w-full flex-col items-center justify-center gap-2.5 border-b border-[#AAA] p-3",
                className,
            )}
            {...props}
        />
    );
}

export default GalleryContainer;
