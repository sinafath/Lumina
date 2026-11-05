import CheckoutProgressSteps from "@/ui/pages/Checkout/CheckoutProgressSteps";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import "@/ui/components/Layout/Footer/footer.css";
import "./style.css";

export default async function Layout({ children }: LayoutProps<"/[lang]">) {
  const { dictionary } = await getCurrentDictionary();
  const checkoutSteps = [
    dictionary["checkout.review"],
    dictionary["checkout.details"],
    dictionary["checkout.payment"],
  ];
  return (
    <main className="w-full">
      <CheckoutProgressSteps steps={checkoutSteps} />
      {children}
    </main>
  );
}
