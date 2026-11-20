"use client";

import { cn } from "@/ui/lib/utils";
import { CloseIcon } from "@/ui/components/Icons";
import { useToggle } from "../ToggleContext";

type CloseButtonProps = {
    className?: string;
    IconClassName?: string;
};

function CloseButton({ className, IconClassName }: CloseButtonProps) {
    const { setIsOpen } = useToggle();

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