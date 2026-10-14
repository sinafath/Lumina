import { Footer, Links } from "@/ui/components/Layout";
import Empty from "@/ui/components/Empty";
import CheckoutProgressSteps from "@/ui/pages/Checkout/CheckoutProgressSteps";

const checkoutSteps = ["Review", "Details", "Payment"];

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <>
      <CheckoutProgressSteps steps={checkoutSteps} />
      {children}
      <Footer>
        <Links />
        <Empty />
      </Footer>
    </>
  );
}
