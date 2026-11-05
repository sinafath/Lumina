import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import {
  Body,
  Label,
  LabelCell,
  Row,
  Table,
  Value,
  Cell,
} from "@/ui/styles/Checkout/SummaryTable";

async function CheckoutSummaryTable() {
  const {
    dictionary: {
      checkout: {
        location,
        selectedDate,
        duration,
        numberOfGuests,
        pricePerPerson,
        subtotal,
        taxes,
        included,
      },
    },
  } = await getCurrentDictionary();
  const rows = [
    { label: location },
    { label: selectedDate },
    { label: duration },
    { label: numberOfGuests },
    { label: pricePerPerson },
    { label: subtotal },
    { label: taxes, value: included },
  ];

  return (
    <Table>
      <Body>
        {rows.map((row, index) => (
          <Row
            key={index}
            className={
              index < rows.length - 1 ? "border-b border-b-gray-600" : ""
            }
          >
            <LabelCell>
              <Label>{row.label}</Label>
            </LabelCell>
            <Cell>
              {row.value && <Value>{row.value}</Value>}
            </Cell>
          </Row>
        ))}
      </Body>
    </Table>
  );
}

export default CheckoutSummaryTable;
