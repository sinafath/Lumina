import { Footer, Links } from "@/ui/components/Layout";
import Empty from "@/ui/components/Empty";
import CheckoutProgressSteps from "@/ui/pages/Checkout/CheckoutProgressSteps";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

export default async function Layout({ children }: LayoutProps<"/[lang]">) {
  const { dictionary } = await getCurrentDictionary();
  const checkoutSteps = [
    dictionary["checkout.review"],
    dictionary["checkout.details"],
    dictionary["checkout.payment"],
  ];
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
