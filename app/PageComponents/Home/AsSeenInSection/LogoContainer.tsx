import type { HTMLAttributes } from "react";

export function LogoContainer({ className = "",children, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={`flex h-[43px] w-full items-start ${className}`} {...props} >
                            <div className="flex h-full w-full items-center justify-center rounded-sm bg-[#1A1A1A] px-4">
                                {children}
        </div>
        </div>;
}

export default LogoContainer