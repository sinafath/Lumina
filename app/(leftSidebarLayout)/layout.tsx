import { Links, HostForm, Main } from "@/components/Layout";
import { Empty } from "@/components/Empty";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <>
      {children}
      <footer className="flex flex-col gap-5 w-full xl:flex-row">
        <Empty/>
        <Links />
      </footer>
    </>
  );
}
