import type { ImgHTMLAttributes } from "react";

 function Logo({ className = "", ...props }: ImgHTMLAttributes<HTMLImageElement>) {
    return <img src="/Image 6.png"
        className={` w-[94px] max-w-none mx-auto py-2.5 lg:py-6 ${className}`} {...props} />;
}

export default Logo