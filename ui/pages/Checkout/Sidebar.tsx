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
  const { dictionary } = await getCurrentDictionary();
  return (
    <CheckoutSidebarContainer>
      <CheckoutSidebarPanel isOpen>
        <CheckoutTotalWrapper>
          
          <DetailsRow>
            <CheckoutTotalLabelContainer>
              <CheckoutTotalLabel>{dictionary["checkout.total"]}</CheckoutTotalLabel>
            </CheckoutTotalLabelContainer>
            <CheckoutTotalValueContainer>
              <CheckoutTotalValue>€5,700</CheckoutTotalValue>
            </CheckoutTotalValueContainer>
          </DetailsRow>
        </CheckoutTotalWrapper>
        <CheckoutBookingButton fullWidth>
          {dictionary["experience.book"]}
        </CheckoutBookingButton>
      </CheckoutSidebarPanel>
    </CheckoutSidebarContainer>
  );
}

export default CheckoutSidebar;