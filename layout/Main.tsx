import { ReactNode } from "react";

type MainProps = {
    children: ReactNode;
};

 function Main({ children }: MainProps) {
    return (
        <main className="mb-5 flex w-full flex-col items-center gap-5 xl:gap-6">
            {children}
        </main>
    );
}

export default Main