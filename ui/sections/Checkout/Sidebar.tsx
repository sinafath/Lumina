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

type CheckoutSidebarProps = {
  subtotal: string;
  detailsHref: string;
};

async function CheckoutSidebar({ subtotal, detailsHref }: CheckoutSidebarProps) {
  const {
    dictionary: {
      checkout: { total },
      experience: { book },
    },
  } = await getCurrentDictionary();

  return (
    <CheckoutSidebarContainer>
      <CheckoutSidebarPanel >
        <CheckoutTotalWrapper>
          <DetailsRow>
            <CheckoutTotalLabelContainer>
              <CheckoutTotalLabel>{total}</CheckoutTotalLabel>
            </CheckoutTotalLabelContainer>
            <CheckoutTotalValueContainer>
              <CheckoutTotalValue>{subtotal}</CheckoutTotalValue>
            </CheckoutTotalValueContainer>
          </DetailsRow>
        </CheckoutTotalWrapper>
        <CheckoutBookingButton href={detailsHref} fullWidth>
          {book}
        </CheckoutBookingButton>
      </CheckoutSidebarPanel>
    </CheckoutSidebarContainer>
  );
}

export default CheckoutSidebar;
