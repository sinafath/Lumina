import { Button } from "@/ui/shadcn/button"
import { RangeCalendar } from "@/ui/shadcn/calendar"
import { Popover, PopoverTrigger } from "@/ui/shadcn/popover"
import { cn } from "cn"
import { DateRangeDisplay } from "./DateRangeDisplay"
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries"
import CalendarSwitcher from "./CalendarSwitcher"

type DatePickerWithRangeProps = {
  theme?: "dark" | "light"
}

const locales = { fa: "fa-IR", en: "en-US" }
async function DatePickerWithRange({ theme = "light" }: DatePickerWithRangeProps) {
  const { dictionary } = await getCurrentDictionary()
  const themeClassName = theme === "light" ?
    ` border-gray-400 text-white placeholder:text-gray-200` :
    `border-gray-800 text-black placeholder:text-gray-900`
  return (
    <div
      data-slot="field"
      className={cn(themeClassName, " lg:max-w-40 mx-auto w-full border-b pb-2 lg:h-8.75 text-start")}>
      <PopoverTrigger>
        <Button noStyle
          id="date-picker-range"
          className="justify-start w-full text-start h-full font-normal text-nowrap text-gray-200"
        >
          <DateRangeDisplay >
            {dictionary["date.pickDate"]}
          </DateRangeDisplay>
        </Button>
        <Popover className="w-auto p-0" placement="bottom start">
          <RangeCalendar numberOfMonths={2} />
          <CalendarSwitcher gregory={dictionary["date.gregory"]} persian={dictionary["date.persian"]} />
        </Popover>
      </PopoverTrigger>
    </div>
  )
}

export { DatePickerWithRange }