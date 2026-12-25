import  { Link } from "@/ui/components/Buttons";
import {
  ActionContainer,
  CancellationText,
  Card,
  Details,
  TotalLabel,
  TotalLabelContainer,
  TotalRow,
  TotalValue,
  TotalValueContainer,
} from "@/web/ui/styles/Checkout/ContinueCard";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";

type ContinueCardProps = {
  subtotal: string;
  detailsHref: string;
};

async function ContinueCard({ subtotal, detailsHref }: ContinueCardProps) {
  const {
    dictionary: {
      checkout: { total, cancellation, continue: continueLabel },
    },
  } = await getCurrentDictionary();

  return (
    <Card>
      <TotalRow>
        <TotalLabelContainer>
          <TotalLabel>{total}</TotalLabel>
        </TotalLabelContainer>
        <TotalValueContainer>
          <TotalValue>{subtotal}</TotalValue>
        </TotalValueContainer>
      </TotalRow>
      <Details>
        <CancellationText>
          {cancellation}
        </CancellationText>
        <ActionContainer>
          <Link
            href={detailsHref}
            hasArrowIcon
            theme="outline"
            fullWidth
          >
            {continueLabel}
          </Link>
        </ActionContainer>
      </Details>
    </Card>
  );
}

export default ContinueCard;
