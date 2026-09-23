import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
type Main = {
    children: ReactNode;
};
export function Layout({ children }: Main) {
    return (
        <div className="flex min-h-screen w-full flex-col
            items-start  xl:py-12.5 xl:px-22.5 overflow-x-hidden px-4 py-6 bg-[#1A1A1A]">
            <Header />
            {children}
            <Footer />
        </div>
    );
}