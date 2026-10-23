import { getCurrentDictionary, MessageKey } from "@/ui/lib/i18n/dictionaries";
import {
  Body,
  Label,
  LabelCell,
  Row,
  Table,
  Value,
  Cell,
} from "@/ui/styles/Checkout/SummaryTable";

const summaryRows: { label: MessageKey, value?: MessageKey }[] = [
  { label: "checkout.location", },
  { label: "checkout.selectedDate", },
  { label: "checkout.duration", },
  { label: "checkout.numberOfGuests" },
  { label: "checkout.pricePerPerson" },
  { label: "checkout.subtotal" },
  { label: "checkout.taxes", value: "checkout.included" },
];

async function CheckoutSummaryTable() {
  const { dictionary } = await getCurrentDictionary();
  const loclaziedRows = summaryRows.map(({ label, value }) => ({
    label: dictionary[label], value: value ? dictionary[value] : undefined

  }))
  return (
    <Table>
      <Body>
        {loclaziedRows.map((row, index) => (
          <Row
            key={`${row.label}-${index}`}
            className={
              index < summaryRows.length - 1
                ? "border-b border-b-gray-600"
                : ""
            }
          >
            <LabelCell>
              <Label>{row.label}</Label>
            </LabelCell>
            <Cell>
              <Value>{row.value}</Value>
            </Cell>
          </Row>
        ))}
      </Body>
    </Table>
  );
}
export default CheckoutSummaryTable;
