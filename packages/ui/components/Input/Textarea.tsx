"use client";

import { cn } from "cn";
import type { TextareaHTMLAttributes } from "react";
import { useControllerForm } from "../Form/FormAppContext";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

const textareaStyles =
    "block h-18 w-full resize-none items-start border-b border-gray-400 bg-transparent text-md text-white outline-none placeholder:text-gray-200";

function FormTextarea({
    name,
    className = "",
    ...props
}: TextareaProps & { name: string }) {
    const {
        field,
        fieldState: { error },
    } = useControllerForm(name);

    return (
        <div className="relative w-full">
            <textarea
                {...props}
                {...field}
                aria-invalid={!!error}
                className={cn(textareaStyles, error && "border-red-500", className)}
            />
            {error?.message && (
                <p className="absolute inset-s-0 top-full z-10 mt-1 text-xs text-red-500">
                    {error.message}
                </p>
            )}
        </div>
    );
}

export function Textarea({ className = "", ...props }: TextareaProps) {
    if (props.name) {
        return (
            <FormTextarea
                {...props}
                name={props.name}
                className={className}
            />
        );
    }

    return (
        <textarea
            className={cn(textareaStyles, className)}
            {...props}
        />
    );
}
