import { cn } from "@/ui/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

function ImageFrame({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn("relative h-84.75 w-full lg:h-118.25", className)}
            {...props}
        />
    );
}

export default ImageFrame;
