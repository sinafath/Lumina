import type { HTMLAttributes } from "react";

function Date({ className = "", ...props }: HTMLAttributes<HTMLParagraphElement>) {
    return <p className={`text-gray-300 ${className}`} {...props} />;
}

export default Date;