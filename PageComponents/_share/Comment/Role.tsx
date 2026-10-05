import type { HTMLAttributes } from "react";

function Role({ className = "", ...props }: HTMLAttributes<HTMLParagraphElement>) {
    return <p className={`text-[#EBEBEA] ${className}`} {...props} />;
}

export default Role;