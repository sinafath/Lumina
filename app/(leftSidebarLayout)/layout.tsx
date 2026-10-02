import { Footer, Links } from "@/components/Layout";
import  Empty  from "@/components/Empty";

export default function Layout({ children }: LayoutProps<"/">) {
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
