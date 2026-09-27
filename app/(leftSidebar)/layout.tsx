import { Links, HostForm, Main } from "@/components/Layout";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Main>{children}</Main>
      <footer className="flex flex-col gap-5 xl:gap-5 w-full xl:flex-row">
        <HostForm />
        <Links />
      </footer>
    </>
  );
}
