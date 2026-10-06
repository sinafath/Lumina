import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function ImageControl({ children }: ChildrenProps) {
    return (
        <div className="absolute inset-s-6 top-6 lg:inset-s-9.5 
        lg:top-auto lg:bottom-10  h-6.25 w-6.25
         md:w-10 md:h-10 flex items-center justify-center">
            {children}
        </div>
    );
}
