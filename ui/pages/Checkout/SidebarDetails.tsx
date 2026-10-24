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

async function SidebarDetails() {
  const { dictionary } = await getCurrentDictionary();
  return (
    <CheckoutSidebarContainer>
      <CheckoutSidebarPanel isOpen>
        <CheckoutTotalWrapper className="gap-4">
          <Inputs>
            {[dictionary["checkout.selectedDateInput"], dictionary["checkout.guestsInput"]].map((label) => (
              <Input key={label} placeholder={label} />
            ))}
          </Inputs>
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

export default SidebarDetails;