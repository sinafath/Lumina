"use client";

import { Button } from "@/ui/components/Base/button";
import { Popover, PopoverTrigger } from "@/ui/components/Base/popover";
import { DateRangeDisplay } from "./DateRangeDisplay";
import CalendarSwitcher from "./CalendarSwitcher";
import { DateProvider } from "./DateProvider";
import RangeDateField from "./RangeDateField";
import FutureRangeCalendar from "./FutureRangeCalendar";

export type RangeDatePickerProps = {
  theme?: "dark" | "light";
  placeholder: string;
};

function RangeDatePicker({
  theme = "light",
  placeholder,
}: RangeDatePickerProps) {
  return (
    <DateProvider>
      <RangeDateField theme={theme}>
        <PopoverTrigger>
          <Button
            noStyle
            id="date-picker-range"
            className="h-full w-full justify-start text-start text-sm font-normal text-nowrap text-gray-200"
          >
            <DateRangeDisplay>{placeholder}</DateRangeDisplay>
          </Button>
          <Popover
            className="w-auto border border-gray-400 p-3 lg:p-4"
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
