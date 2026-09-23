import type { ReactNode } from "react";

type LayoutShellProps = {
    children: ReactNode;
};

 function LayoutShell({ children }: LayoutShellProps) {
    return (
        <div className="flex min-h-screen w-full flex-col items-start overflow-x-hidden bg-[#1A1A1A] px-4 py-6 xl:px-22.5 xl:py-12.5">
            {children}
        </div>
    );
}

export default LayoutShell