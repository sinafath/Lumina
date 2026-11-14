import { Button } from "@/ui/shadcn/button";
import { RangeCalendar } from "@/ui/shadcn/calendar";
import { Popover, PopoverTrigger } from "@/ui/shadcn/popover";
import { cn } from "@/ui/lib/utils"; // اصلاح مسیر ایمپورت
import { DateRangeDisplay } from "./DateRangeDisplay";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import CalendarSwitcher from "./CalendarSwitcher";
import { DateProvider } from "./DateProvider";

type DatePickerWithRangeProps = {
  theme?: "dark" | "light";
};

async function DatePickerWithRange({ theme = "light" }: DatePickerWithRangeProps) {
  const {
    dictionary: {
      common: { when },
      date: { gregory, persian },
    },
  } = await getCurrentDictionary();

  const themeClassName =
    theme === "light"
      ? ` border-gray-400 text-white placeholder:text-gray-200`
      : `border-gray-800 text-black placeholder:text-gray-900`;

  return (
    <DateProvider>
    <div
      data-slot="field"
      className={cn(themeClassName, "mx-0 w-full flex-1 border-b pb-2 lg:h-8.75 text-start")}
    >
      <PopoverTrigger>
        <Button
          noStyle
          id="date-picker-range"
          className="justify-start text-sm w-full text-start h-full font-normal text-nowrap text-gray-200"
        >
          <DateRangeDisplay>{when}</DateRangeDisplay>
        </Button>
        <Popover className="w-auto p-3 lg:p-4 border border-gray-400" placement="bottom start">
          <RangeCalendar numberOfMonths={2} />
          <CalendarSwitcher gregory={gregory} persian={persian} />
        </Popover>
      </PopoverTrigger>
    </div>
    </DateProvider>
  );
}

export { DatePickerWithRange };
