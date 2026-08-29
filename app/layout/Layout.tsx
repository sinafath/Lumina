import { ReactNode } from "react";

type Main = {
    children: ReactNode;
};
export function Layout({ children }: Main) {
    return (
        <div className="flex min-h-screen w-full flex-col
            items-start gap-5 xl:gap-6 xl:py-[50px] xl:px-[90px] overflow-x-hidden px-4 py-6 bg-[#1A1A1A]">
            {children}
        </div>
    );
}