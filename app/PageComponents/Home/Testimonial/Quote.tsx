import type { HTMLAttributes } from "react";

function Quote({ className = "", ...props }: HTMLAttributes<HTMLParagraphElement>) {
    return <p className={`text-white ${className}`} {...props} />;
}

export default Quote;