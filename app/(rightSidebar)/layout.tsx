import { Links, HostForm, Main } from "@/components/Layout";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <>
      {children}
      <footer className="flex flex-col gap-5 w-full xl:flex-row">
        <div className=" xl:flex-[1_1_0%]" />

        <Links />
      </footer>
    </>
  );
}
