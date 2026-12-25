import type { ReactNode } from "react";
import CheckoutProgressSteps from "@/web/ui/pages/Checkout/CheckoutProgressSteps";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import { Footer, Links } from "@/web/ui/Layout";
import HostForm from "@/web/ui/Layout/Footer/HostForm";

interface LayoutProps {
  children: ReactNode;
  params?: Promise<{ lang: string }>;
}

export default async function Layout({ children }: LayoutProps) {
  const { dictionary: { checkout:
    { review, details, payment } } } =
    await getCurrentDictionary();

  const checkoutSteps = [
    review,
    details,
    payment,
  ];

  return (
    <>
      <main className="w-full">
        <CheckoutProgressSteps steps={checkoutSteps} />
        {children}
      </main>
      <Footer className="xl:mt-0 mt-4 xl:[&>*:first-child]:[grid-area:1/3/2/4] xl:[&>*:last-child]:[grid-area:1/1/2/3]">
        <HostForm className="invisible hidden xl:flex" />
        <Links />
      </Footer>
    </>
  );
}
