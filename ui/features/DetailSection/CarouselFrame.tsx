import { cn } from "@/ui/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

function CarouselFrame({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return <div className={cn("relative w-full", className)} {...props} />;
}

export default CarouselFrame;
