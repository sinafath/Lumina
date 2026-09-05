import type { HTMLAttributes } from "react";

export function SearchOptions({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={`flex flex-col gap-2 w-full lg:justify-center lg:flex-row lg:items-center ${className}`}
            {...props}
        />
    );
}