import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import RangeDatePickerClient from "./RangeDatePickerClient";

type DatePickerWithRangeProps = {
  theme?: "dark" | "light";
  placeholder: string;
};

export type RangeDatePickerContentProps = {
  theme: "dark" | "light";
  placeholder: string;
  gregory: string;
  persian: string;
};

async function DatePickerWithRange({
  theme = "light",
  placeholder,
}: DatePickerWithRangeProps) {
  const {
    dictionary: {
      date: { gregory, persian },
    },
  } = await getCurrentDictionary();

  return (
    <RangeDatePickerClient
      theme={theme}
      placeholder={placeholder}
      gregory={gregory}
      persian={persian}
    />
  );
}

export { DatePickerWithRange };
