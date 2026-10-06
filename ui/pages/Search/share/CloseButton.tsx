import { cn } from "@/lib/utils";
import type SetState from "@/lib/type";
import { CloseIcon } from "@/ui/components/Icons";

type CloseButtonProps = {
    className?: string;
    setIsOpen: SetState<boolean>;IconClassName?:string
};

function CloseButton({ className,IconClassName, setIsOpen }: CloseButtonProps) {
    return (
        <button
            onClick={() => setIsOpen(false)}
            className={cn("cursor-pointer", className)}
        >
            <CloseIcon className={IconClassName}/>
        </button>
    );
}

export default CloseButton;