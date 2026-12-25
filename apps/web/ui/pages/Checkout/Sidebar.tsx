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
} from "@/web/ui/styles/Checkout/Sidebar";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import { cn } from "cn";

type CheckoutSidebarProps = {
  subtotal: string;
  detailsHref: string;
};
const sidebarStyles = cn(
  "flex w-full flex-col gap-0 border border-gray-400 bg-transparent p-3",
  "lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4",
  "xl:col-span-2 xl:gap-5",
);

async function CheckoutSidebar({ subtotal, detailsHref }: CheckoutSidebarProps) {
  const {
    dictionary: {
      checkout: { total },
      experience: { book },
    },
  } = await getCurrentDictionary();

  return (
    <CheckoutSidebarContainer>
      <div className={sidebarStyles}>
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
      </div>
    </CheckoutSidebarContainer>
  );
}

export default CheckoutSidebar;
