import type { HTMLAttributes } from "react";

function Content({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={`flex flex-col gap-3  ${className}`} {...props} />;
}

export default Content;