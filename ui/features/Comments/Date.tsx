import type { HTMLAttributes } from "react";

function Date({ className = "", ...props }: HTMLAttributes<HTMLParagraphElement>) {
    const { children, ...attributes } = props;
    return <p className={`text-gray-300 ${className}`} {...attributes}>{children}</p>;
}

export default Date;