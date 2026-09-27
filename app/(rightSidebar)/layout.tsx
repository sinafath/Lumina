import { Links, HostForm, Main } from "@/components/Layout";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <>
      <div className=" flex w-full flex-col items-center gap-5 xl:gap-6 xl:flex-row">
        {children}
      </div>
      <footer className="flex flex-col gap-5 xl:gap-5 w-full xl:flex-row">
        <div className="w-full lg:flex-[1_1_0%] " />
        <Links />
      </footer>
    </>
  );
}
