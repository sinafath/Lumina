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

function SidebarDetails() {
  return (
    <CheckoutSidebarContainer>
      <CheckoutSidebarPanel isOpen>
        <CheckoutTotalWrapper className="gap-4">
          <Inputs>
            {["Selected date", "Number of guests "].map((label) => (
              <Input key={label} placeholder={label} />
            ))}
          </Inputs>
          <DetailsRow>
            <CheckoutTotalLabelContainer>
              <CheckoutTotalLabel>Total:</CheckoutTotalLabel>
            </CheckoutTotalLabelContainer>
            <CheckoutTotalValueContainer>
              <CheckoutTotalValue>€5,700</CheckoutTotalValue>
            </CheckoutTotalValueContainer>
          </DetailsRow>
        </CheckoutTotalWrapper>
        <CheckoutBookingButton fullWidth>
          Book This Experience
        </CheckoutBookingButton>
      </CheckoutSidebarPanel>
    </CheckoutSidebarContainer>
  );
}

export default SidebarDetails;