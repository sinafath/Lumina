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
import { searchSchema } from "@/database/schema/searchSchema";
import searchParamsToValues from "@/database/lib/searchParamsToValues";
import { getExperienceCardDataBySlug } from "@/database/repositories";
import { verifyUserSession } from "@/database/lib/sessions/user-session";
import formatCurrency from "@/ui/lib/localization/formatCurrency";
import { buildFormUrl } from "@/ui/components/Form/buildFormUrl";
import { notFound } from "next/navigation";

async function AsideDetails({
  searchParams,
}: {
  searchParams: PageProps<"/[lang]/checkout">["searchParams"];
}) {
  const rawSearchParams = await searchParams;
  const { experience: slug, guests } = searchParamsToValues(
    rawSearchParams,
    searchSchema,
  );
  if (!slug) notFound();
  const {
    locale,
    dictionary: {
      checkout: { total },
      experience: { book },
      common: { when },
    },
  } = await getCurrentDictionary();

  const experience = await getExperienceCardDataBySlug(slug, locale);

  if (!experience) notFound();

  const { email } = await verifyUserSession();

  const subtotal = formatCurrency(
    experience.price.amountCents * (guests.adults + guests.children),
    experience.price.currency,
    locale,
  );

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
