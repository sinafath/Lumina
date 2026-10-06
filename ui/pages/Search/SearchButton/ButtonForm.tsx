import ArrowButtonSmall from "@/ui/components/Buttons/ArrowButtonSmall";
import type { ArrowButtonSmallProps } from "@/ui/components/Buttons/ArrowButtonSmall";
import { cn } from "cn";

function ButtonForm({ className, children }: ArrowButtonSmallProps) {
    return <ArrowButtonSmall className={cn("self-end xl:self-start mt-3",className)}>{children}</ArrowButtonSmall>

}

export default ButtonForm