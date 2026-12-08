import type { ReactNode } from "react";
import CheckoutProgressSteps from "@/ui/sections/Checkout/CheckoutProgressSteps";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import "@/ui/components/Layout/Footer/footer.css";
import "./style.css";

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
    <main className="w-full">
      <CheckoutProgressSteps steps={checkoutSteps} />
      {children}
    </main>
  );
}
