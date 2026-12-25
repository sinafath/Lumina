import type { HTMLAttributes } from "react";

function Identity({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={className} {...props} />;
}

export default Identity;