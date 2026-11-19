import { Button } from "@/ui/components/Buttons";
import type { ButtonProps } from "@/ui/components/Buttons";
import { cn } from "cn";

function ButtonForm({ className, children }: ButtonProps) {
    return <Button hasArrowIcon className={cn("self-end xl:self-start mt-3",className)}>{children}</Button>

}

export default ButtonForm