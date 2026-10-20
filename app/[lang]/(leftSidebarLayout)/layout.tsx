import { Footer, Links } from "@/ui/components/Layout";
import  Empty  from "@/ui/components/Empty";

export default function Layout({ children }: LayoutProps<"/[lang]">) {
  return (
    <>
      {children}
      <Footer>
        <Empty/>
        <Links />
      </Footer>
    </>
  );
}
