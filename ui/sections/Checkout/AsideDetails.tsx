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

async function AsideDetails() {
  const {
    dictionary: {
      checkout: { selectedDateInput, guestsInput, total },
      experience: { book },
      common: { when },
    },
  } = await getCurrentDictionary();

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
              <CheckoutTotalValue>€5,700</CheckoutTotalValue>
            </CheckoutTotalValueContainer>
          </DetailsRow>
        </CheckoutTotalWrapper>
        <CheckoutBookingButton href="/checkout/booking" fullWidth>
          {book}
        </CheckoutBookingButton>
      </CheckoutSidebarPanel>
    </CheckoutSidebarContainer>
  );
}

export default AsideDetails;
