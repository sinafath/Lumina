import type { HTMLAttributes } from "react";

function Quote({ className = "", ...props }: HTMLAttributes<HTMLParagraphElement>) {
    const { children, ...attributes } = props;
    return <p className={`text-white ${className}`} {...attributes}>{children}</p>;
}

export default Quote;