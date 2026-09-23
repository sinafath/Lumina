import type { HTMLAttributes } from "react";

function Count({ className = "", ...props }: HTMLAttributes<HTMLSpanElement>) {
    return <span className={`mx-1 text-[#F4B942] ${className}`} {...props} />;
}

export default Count