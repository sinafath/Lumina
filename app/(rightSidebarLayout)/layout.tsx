import { Footer, Links, HostForm, Main } from "@/ui/components/Layout";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Main>{children}</Main>
      <Footer className="xl:gap-5">
        <HostForm />
        <Links />
      </Footer>
    </>
  );
}
