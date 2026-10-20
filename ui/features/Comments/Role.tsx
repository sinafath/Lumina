import type { HTMLAttributes } from "react";

function Role({ className = "", ...props }: HTMLAttributes<HTMLParagraphElement>) {
    return <p className={`text-gray-200 ${className}`} {...props} />;
}

export default Role;