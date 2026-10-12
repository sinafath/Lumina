import { Footer, Links } from "@/ui/components/Layout";
import Empty from "@/ui/components/Empty";
import ProgressSteps from "@/ui/components/ProgressSteps/ProgressSteps";

const checkoutSteps = ["Review", "Details", "Payment"];

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <>
      <ProgressSteps steps={checkoutSteps} currentStep={1} />
      {children}
      <Footer>    
            
        <Links />
        <Empty />
      </Footer>
    </>
  );
}
