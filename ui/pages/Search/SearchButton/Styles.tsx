import ArrowButton from "@/ui/components/Buttons/ArrowButton";
import type { ArrowButtonProps } from "@/ui/components/Buttons/ArrowButton";
import { cn } from "cn";

function ButtonForm({ className, children }: ArrowButtonProps) {
    return <ArrowButton className={cn("self-end xl:self-start mt-3",className)}>{children}</ArrowButton>

}

export default ButtonForm