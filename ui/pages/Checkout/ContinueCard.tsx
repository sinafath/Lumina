import ArrowButton from "@/ui/components/Buttons/ArrowButton";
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

function ContinueCard() {
  return (
    <Card>
      <TotalRow>
        <TotalLabelContainer>
          <TotalLabel>Total:</TotalLabel>
        </TotalLabelContainer>
        <TotalValueContainer>
          <TotalValue>€5,700</TotalValue>
        </TotalValueContainer>
      </TotalRow>
      <Details>
        <CancellationText>
          Free cancellation up to 14 days before the experience
        </CancellationText>
        <ActionContainer>
          <ArrowButton
            theme="outline"
            fullWidth>Continue</ArrowButton>
        </ActionContainer>
      </Details>
    </Card>
  );
}

export default ContinueCard;
