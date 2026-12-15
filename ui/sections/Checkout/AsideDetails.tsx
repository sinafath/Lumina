import { DetailsRow } from "@/ui/components/Card";
import Inputs from "@/ui/styles/shares/Inputs/Inputs";
import {
  CheckoutBookingButton,
  CheckoutSidebar as CheckoutSidebarContainer,
  CheckoutSidebarPanel,
  CheckoutTotalLabel,
  CheckoutTotalLabelContainer,
  CheckoutTotalValue,
  CheckoutTotalValueContainer,
  CheckoutTotalWrapper,
} from "@/ui/styles/Checkout/Sidebar";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import GuestInput from "@/ui/features/Inputs/GuestInput/GuestInput";
import DatePickerRange from "@/ui/components/Date/RangeDatePicker";
import { getCheckoutSummary } from "@/database/services";
import { verifyUserSession } from "@/database/lib/sessions/user-session";
import { buildFormUrl } from "@/ui/components/Form/buildFormUrl";
import { notFound } from "next/navigation";

async function AsideDetails({
  searchParams,
}: {
  searchParams: PageProps<"/[lang]/checkout">["searchParams"];
}) {
  const rawSearchParams = await searchParams;
  const {
    locale,
    dictionary: {
      checkout: { total },
      experience: { book },
      common: { when },
    },
  } = await getCurrentDictionary();

  const summary = await getCheckoutSummary(rawSearchParams, locale);
  if (!summary) notFound();
  const { subtotal } = summary;

  const { email } = await verifyUserSession();

  return (
    <CheckoutSidebarContainer>
      <CheckoutSidebarPanel >
        <CheckoutTotalWrapper className="gap-4">
          <Inputs className="gap-5 pb-2">
            <DatePickerRange placeholder={when} />
            <GuestInput />
          </Inputs>
          <DetailsRow>
            <CheckoutTotalLabelContainer>
              <CheckoutTotalLabel>{total}</CheckoutTotalLabel>
            </CheckoutTotalLabelContainer>
            <CheckoutTotalValueContainer>
              <CheckoutTotalValue>{subtotal}</CheckoutTotalValue>
            </CheckoutTotalValueContainer>
          </DetailsRow>
        </CheckoutTotalWrapper>
        {email && (
          <CheckoutBookingButton href={buildFormUrl("/checkout/payment", rawSearchParams).url} fullWidth>
            {book}
          </CheckoutBookingButton>
        )}
      </CheckoutSidebarPanel>
    </CheckoutSidebarContainer>
  );
}

export default AsideDetails;
