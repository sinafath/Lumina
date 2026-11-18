import { Aside } from "@/ui/components/Layout";
import { OptionsButton, SearchButton, Main, Column } from "@/ui/pages/Search";
import "@/ui/components/Layout/Footer/footer.css";
import { Suspense } from "react";

export default async function Layout({ children }:  LayoutProps<"/[lang]/search">) {

  return (
   <Main>
      <Aside>
        <Suspense>
        <SearchButton />
        </Suspense>
        <OptionsButton />
      </Aside>
      <Column>    
      {children}
      </Column>
    </Main>
  );
}
