import { cn } from "cn";
import { HTMLAttributes } from "react";

function InputWrapper({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
    return (
        <div
            className={cn(`md:border-e border-x border-b md:border-t border-gray-400
                 w-full lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 
                 lg:ps-4 bg-gray-900 p-3 flex flex-col gap-3`, className)}
            {...props}
        />
    );
}

export default InputWrapper;