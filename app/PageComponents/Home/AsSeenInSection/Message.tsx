import type { HTMLAttributes } from "react";

 function Message({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={`flex min-h-[43px] w-full items-center justify-center overflow-hidden border-x border-b border-[#AAA] px-3 py-2 text-center text-base ${className}`}
            {...props}
        />
    );
}

export default Message