import {
  Body,
  Label,
  LabelCell,
  Row,
  Table,
  Value,
  Cell,
} from "@/ui/styles/Checkout/SummaryTable";

const summaryRows = [
  { label: "Location:", value: "Chianti, Tuscany, Italy" },
  { label: "Selected date:", value: "18 October 2026" },
  { label: "Duration:", value: "4 hours" },
  { label: "Number of guests:", value: "2" },
  { label: "Price per person:", value: "€2,850" },
  { label: "Subtotal:", value: "€5,700" },
  { label: "Subtotal:", value: "€5,700" },
  { label: "Taxes:", value: "Included" },
];

function CheckoutSummaryTable() {
  return (
    <Table>
      <Body>
        {summaryRows.map((row, index) => (
          <Row
            key={`${row.label}-${index}`}
            className={
              index < summaryRows.length - 1
                ? "border-b border-b-[#898989]"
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
