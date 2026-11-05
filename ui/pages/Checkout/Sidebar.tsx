import { DetailsRow } from "@/ui/components/Card";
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

async function CheckoutSidebar() {
  const {
    dictionary: {
      checkout: { total },
      experience: { book },
    },
  } = await getCurrentDictionary();

  return (
    <CheckoutSidebarContainer>
      <CheckoutSidebarPanel isOpen>
        <CheckoutTotalWrapper>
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

export default CheckoutSidebar;
