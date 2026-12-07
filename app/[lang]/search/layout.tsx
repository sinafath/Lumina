import { Aside } from "@/ui/components/Layout";
import { OptionsButton, SearchButton, Main, Column } from "@/ui/sections/Search";
import "@/ui/components/Layout/Footer/footer.css";

export default async function Layout({ children }: LayoutProps<"/[lang]/search">) {

  return (
    <Main>
      <Aside>
        <SearchButton />
        <OptionsButton />
      </Aside>
      <Column>
        {children}
      </Column>
    </Main>
  );
}
