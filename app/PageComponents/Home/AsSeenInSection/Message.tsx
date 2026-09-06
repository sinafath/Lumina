import type { HTMLAttributes } from "react";

 function Message({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={`flex min-h-[43px] w-full items-center justify-center text-white  border-x border-b border-[#AAA] px-3 py-2 text-center ${className}`}
            {...props}
        />
    );
}

export default Message