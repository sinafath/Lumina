import Submit, { type SubmitProps } from "@/ui/components/Form/Submit";
import { cn } from "cn";

function ButtonForm({ className, children }: SubmitProps) {
    return <Submit hasArrowIcon className={cn("self-end xl:self-start mt-3", className)}>{children}</Submit>

}

export default ButtonForm