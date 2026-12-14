
import { Button } from "@/ui/components/Base/button";
import { Popover, PopoverTrigger } from "@/ui/components/Base/popover";
import { DateRangeDisplay } from "./DateRangeDisplay";
import CalendarSwitcher from "./CalendarSwitcher";
import { DateProvider } from "./DateProvider";
import RangeDateField from "./RangeDateField";
import FutureRangeCalendar from "./FutureRangeCalendar";
import { themeType } from "../Input/theme";

export type RangeDatePickerProps = {
  color?: themeType;
  placeholder: string;
};

function RangeDatePicker({
  color = "white",
  placeholder,
}: RangeDatePickerProps) {
  return (
    <DateProvider>
      <RangeDateField color={color}>
        <PopoverTrigger>
          <Button
            noStyle
            id="date-picker-range"
            className="h-full w-full justify-start text-start text-sm font-normal text-nowrap text-gray-200"
          >
            <DateRangeDisplay>{placeholder}</DateRangeDisplay>
          </Button>
          <Popover
            className="w-auto max-w-[calc(100vw-2rem)] border border-gray-400 p-3 lg:p-4 overflow-x-auto overflow-y-auto max-h-[80vh] scroll-smooth md:max-h-none md:max-w-none md:overflow-visible"
            placement="bottom start"
          >
            <FutureRangeCalendar />
            <CalendarSwitcher />
          </Popover>
        </PopoverTrigger>
      </RangeDateField>
    </DateProvider>
  );
}

export default RangeDatePicker;
