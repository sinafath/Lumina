import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import {
  Body,
  Label,
  LabelCell,
  Row,
  Table,
  Value,
  Cell,
} from "@/web/ui/styles/Checkout/SummaryTable";

type CheckoutSummaryTableProps = {
  location?: string;
  selectedDate?: string;
  numberOfGuests: string;
  pricePerPerson?: string | null;
  subtotal?: string;
};

async function CheckoutSummaryTable({
  location,
  selectedDate,
  numberOfGuests,
  pricePerPerson,
  subtotal,
}: CheckoutSummaryTableProps) {
  const {
    dictionary: {
      checkout: {
        location: locationLabel,
        selectedDate: selectedDateLabel,
        numberOfGuests: numberOfGuestsLabel,
        pricePerPerson: pricePerPersonLabel,
        subtotal: subtotalLabel,
        taxes,
        included,
      },
    },
  } = await getCurrentDictionary();
  const rows = [
    { label: locationLabel, value: location ?? "-" },
    { label: selectedDateLabel, value: selectedDate ?? "-" },
    { label: numberOfGuestsLabel, value: numberOfGuests },
    { label: pricePerPersonLabel, value: pricePerPerson ?? "-" },
    { label: subtotalLabel, value: subtotal ?? "-" },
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
