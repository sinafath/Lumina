import { Button } from "@/ui/components/Base/button";
import { Popover, PopoverTrigger } from "@/ui/components/Base/popover";
import { DateRangeDisplay } from "./DateRangeDisplay";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import CalendarSwitcher from "./CalendarSwitcher";
import { DateProvider } from "./DateProvider";
import RangeDateField from "./RangeDateField";
import FutureRangeCalendar from "./FutureRangeCalendar";

type DatePickerWithRangeProps = {
  theme?: "dark" | "light";
  placeholder:string
};

async function DatePickerWithRange({ theme = "light",placeholder }: DatePickerWithRangeProps) {
  const {
    dictionary: {
      common: { when },
      date: { gregory, persian },
    },
  } = await getCurrentDictionary();

  return (
    <DateProvider>
      <RangeDateField theme={theme}>
        <PopoverTrigger>
          <Button
            noStyle
            id="date-picker-range"
            className="justify-start text-sm w-full text-start h-full font-normal text-nowrap text-gray-200"
          >
            <DateRangeDisplay>{placeholder}</DateRangeDisplay>
          </Button>
          <Popover className="w-auto p-3 lg:p-4 border border-gray-400" placement="bottom start">
            <FutureRangeCalendar />
            <CalendarSwitcher gregory={gregory} persian={persian} />
          </Popover>
        </PopoverTrigger>
      </RangeDateField>
    </DateProvider>
  );
}

export { DatePickerWithRange };
