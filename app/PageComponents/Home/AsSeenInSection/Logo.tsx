import type { ImgHTMLAttributes } from "react";

 function Logo({ className = "", ...props }: ImgHTMLAttributes<HTMLImageElement>) {
    return <img src="/Image 6.png"
        className={`h-6 w-[94px] max-w-none mx-auto ${className}`} {...props} />;
}

export default Logo