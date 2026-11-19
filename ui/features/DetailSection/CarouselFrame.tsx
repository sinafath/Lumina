import { cn } from "@/ui/lib/utils";
import type { ComponentProps } from "react";

function CarouselFrame({
    className = "",
    ...props
}: ComponentProps<"div">) {
    return <div className={cn("relative w-full", className)} {...props} />;
}

export default CarouselFrame;
