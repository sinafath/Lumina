import { Links, HostForm, Main } from "@/Layout";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Main>{children}</Main>
      <footer className="flex flex-col gap-5 xl:gap-6 w-full lg:flex-row">
        <HostForm />
        <Links />
      </footer>
    </>
  );
}
