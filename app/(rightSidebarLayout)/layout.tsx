import { Footer, Links } from "@/ui/components/Layout";
import Empty from "@/ui/components/Empty";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <>
      {children}
      <Footer>        
        <Links />
        <Empty />
      </Footer>
    </>
  );
}
