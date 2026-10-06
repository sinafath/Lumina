import { Footer, Links, HostForm, Main } from "@/ui/components/Layout";

export default function Layout({ children }: LayoutProps<"/">) {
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
