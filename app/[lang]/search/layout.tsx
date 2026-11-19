import { Aside } from "@/ui/components/Layout";
import { OptionsButton, SearchButton, Main, Column } from "@/ui/pages/Search";
import SearchButtonSkeleton from "@/ui/pages/Search/SearchButtonSkeleton";
import "@/ui/components/Layout/Footer/footer.css";
import { Suspense } from "react";

export default async function Layout({ children }:  LayoutProps<"/[lang]/search">) {

  return (
   <Main>
      <Aside>
        <Suspense fallback={<SearchButtonSkeleton />}>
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
