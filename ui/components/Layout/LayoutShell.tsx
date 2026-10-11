import type { ReactNode } from "react";

type LayoutShellProps = {
    children: ReactNode;
};

 function LayoutShell({ children }: LayoutShellProps) {
    return (
        <div className="flex w-full flex-col items-start  bg-[#1b1b1b] px-4 py-6 xl:px-22.5 xl:py-12.5">
            {children}
        </div>
    );
}

export default LayoutShell