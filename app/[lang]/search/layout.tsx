import { Aside, Footer, HostForm, Links } from "@/ui/components/Layout";
import { OptionsButton, SearchButton, Main, Column } from "@/ui/sections/Search";

export default async function Layout({ children }: LayoutProps<"/[lang]/search">) {

  return (
    <>
      <Main>
        <Aside>
          <SearchButton />
          <OptionsButton />
        </Aside>
        <Column>
          {children}
        </Column>
      </Main>
      <Footer className="xl:mt-0 mt-4">
        <HostForm className="invisible hidden xl:flex"/>
        <Links />
      </Footer>
    </>
  );
}
