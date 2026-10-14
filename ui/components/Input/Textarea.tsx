import { cn } from "cn";
import type { TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ className = "", ...props }: TextareaProps) {
    return (
        <textarea
            className={cn(
                "block h-18 w-full resize-none items-start border-b border-[#AAA] bg-transparent text-lg text-white outline-none placeholder:text-[#EBEBEA]",
                className,
            )}
            {...props}
        />
    );
}
