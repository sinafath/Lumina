import type { HTMLAttributes } from "react";

export function Heading({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={`flex h-[43px] w-full cursor-pointer items-center justify-center overflow-hidden px-3 text-center text-lg text-white ${className}`}
            {...props}
        />
    );
}

export default Heading