import { Links, HostForm, Main } from "@/components/Layout";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <>
        <div className=" flex w-full flex-col xl:py-5 items-center xl:items-start gap-5 xl:flex-row">
        {children}
      </div>
      <footer className="flex flex-col gap-5 w-full xl:flex-row">
        <div className=" xl:flex-[1_1_0%]" />

        <Links />
      </footer>
    </>
  );
}
