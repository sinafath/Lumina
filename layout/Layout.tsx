import { ReactNode } from "react";
import { Main, Footer, Header, LayoutShell, HostForm } from "./index";

type Main = {
    children: ReactNode;
};

function Layout({ children }: Main) {
    return (
        <LayoutShell>
            <Header />
            <Main>{children}</Main>
            <Footer />
        </LayoutShell>
    );
}

function HomeLayout({ children }: Main) {
    return (
        <LayoutShell>
            <Header />
            <Main>{children}</Main>
            <HostForm />
            <Footer />
        </LayoutShell>
    );
}

export { Layout, HomeLayout };