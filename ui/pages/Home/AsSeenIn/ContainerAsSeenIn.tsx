import type { HTMLAttributes } from "react";

 function ContainerAsSeenIn({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={`relative flex w-full flex-col items-start border border-[#AAA] ${className}`} {...props} />;
}

export default ContainerAsSeenIn