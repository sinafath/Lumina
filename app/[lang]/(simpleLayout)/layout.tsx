import { Footer, Links, HostForm, Main } from "@/ui/components/Layout";

export default function Layout({ children }: LayoutProps<"/[lang]">) {
  return (
    <>
      <Main>{children}</Main>
      <Footer>
        <HostForm />
        <Links />
      </Footer>
    </>
  );
}
