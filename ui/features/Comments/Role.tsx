import type { HTMLAttributes } from "react";

function Role({ className = "", ...props }: HTMLAttributes<HTMLParagraphElement>) {
    const { children, ...attributes } = props;
    return <p className={`text-gray-200 ${className}`} {...attributes}>{children}</p>;
}

export default Role;