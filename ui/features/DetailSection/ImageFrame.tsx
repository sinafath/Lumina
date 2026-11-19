import { cn } from "@/ui/lib/utils";
import type { ComponentProps } from "react";

function ImageFrame({
    className = "",
    ...props
}: ComponentProps<"div">) {
    return (
        <div
            className={cn("relative h-84.75 w-full lg:h-118.25", className)}
            {...props}
        />
    );
}

export default ImageFrame;
