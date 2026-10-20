import { cn } from "@/ui/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

type GalleryContainerProps = ComponentPropsWithoutRef<"div"> & {
    borderBottom?: boolean;
};

function GalleryContainer({
    borderBottom = true,
    className = "",
    ...props
}: GalleryContainerProps) {
    return (
        <div
            className={cn(
                "relative flex w-full flex-col items-center justify-center gap-2.5 px-3 pt-3",
                borderBottom && "border-b border-gray-400 pb-3",
                !borderBottom && "pb-0",
                className,
            )}
            {...props}
        />
    );
}

export default GalleryContainer;
