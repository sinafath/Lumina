import type { HTMLAttributes } from "react";

function Date({ className = "", ...props }: HTMLAttributes<HTMLParagraphElement>) {
    return <p className={`text-[#D5D5D5] ${className}`} {...props} />;
}

export default Date;