import type { HTMLAttributes } from "react";

 function Message({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={`flex  w-full items-center justify-center border-x border-b border-[#AAA] py-2 lg:py-4   ${className}`}
            {...props}
        />
    );
}

export default Message