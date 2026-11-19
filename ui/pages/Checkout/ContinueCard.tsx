import  { Button } from "@/ui/components/Buttons";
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
} from "@/ui/styles/Checkout/ContinueCard";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

async function ContinueCard() {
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
          <TotalValue>€5,700</TotalValue>
        </TotalValueContainer>
      </TotalRow>
      <Details>
        <CancellationText>
          {cancellation}
        </CancellationText>
        <ActionContainer>
          <Button
          hasArrowIcon
            theme="outline"
            fullWidth
          >
            {continueLabel}
          </Button>
        </ActionContainer>
      </Details>
    </Card>
  );
}

export default ContinueCard;
