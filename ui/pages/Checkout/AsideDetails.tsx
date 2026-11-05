import { DetailsRow } from "@/ui/components/Card";
import { Input } from "@/ui/components/Input/Input";
import Inputs from "@/ui/features/SearchForm/Inputs";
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

async function AsideDetails() {
  const {
    dictionary: {
      checkout: { selectedDateInput, guestsInput, total },
      experience: { book },
    },
  } = await getCurrentDictionary();

  return (
    <CheckoutSidebarContainer>
      <CheckoutSidebarPanel isOpen>
        <CheckoutTotalWrapper className="gap-4">
          <Inputs>
            {[selectedDateInput, guestsInput].map((label) => (
              <Input key={label} placeholder={label} />
            ))}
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
        <CheckoutBookingButton fullWidth>
          {book}
        </CheckoutBookingButton>
      </CheckoutSidebarPanel>
    </CheckoutSidebarContainer>
  );
}

export default AsideDetails;
