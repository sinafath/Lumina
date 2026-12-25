import type { Currency } from "@/database/generated/prisma/client";
import {  Locale } from "../i18n/dictionaries";

const INTL_CURRENCY: Record<Currency, string> = {
  USD: "USD",
  TOMAN: "IRR",
};

 function formatCurrency(amountCents: number, currency: Currency, locale: Locale) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: INTL_CURRENCY[currency],
  }).format(amountCents / 100);
}

export { formatCurrency }
export default formatCurrency;
