import ArrowButton from "@/ui/components/Buttons";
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
  const { dictionary } = await getCurrentDictionary();
  return (
    <Card>
      <TotalRow>
        <TotalLabelContainer>
          <TotalLabel>{dictionary["checkout.total"]}</TotalLabel>
        </TotalLabelContainer>
        <TotalValueContainer>
          <TotalValue>€5,700</TotalValue>
        </TotalValueContainer>
      </TotalRow>
      <Details>
        <CancellationText>
          {dictionary["checkout.cancellation"]}
        </CancellationText>
        <ActionContainer>
          <ArrowButton
            theme="outline"
            fullWidth>{dictionary["checkout.continue"]}</ArrowButton>
        </ActionContainer>
      </Details>
    </Card>
  );
}

export default ContinueCard;
