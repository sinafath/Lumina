import type { Currency } from "@/database/generated/prisma/client";

const INTL_CURRENCY: Record<Currency, string> = {
  USD: "USD",
  TOMAN: "IRR",
};

function formatCurrency(amountCents: number, currency: Currency, locale: string) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: INTL_CURRENCY[currency],
  }).format(amountCents / 100);
}

export default formatCurrency;
