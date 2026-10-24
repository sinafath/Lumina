import { Button } from "@/ui/shadcn/button"
import { RangeCalendar } from "@/ui/shadcn/calendar"
import { Popover, PopoverTrigger } from "@/ui/shadcn/popover"
import { cn } from "cn"
import { DateProvider, useDate } from "./DateProvider"
import { DateRangeDisplay } from "./DateRangeDisplay"
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries"

type DatePickerWithRangeProps = {
  theme?: "dark" | "light"
}

const locales = { fa: "fa-IR", en: "en-US" }
 async function DatePickerWithRange({ theme = "light" }: DatePickerWithRangeProps) {
  const{dictionary,locale}= await getCurrentDictionary()
  const themeClassName = theme === "light" ?
    ` border-gray-400 text-white placeholder:text-gray-200` :
    `border-gray-800 text-black placeholder:text-gray-900`
  return (
    <DateProvider locale={locale}>
    <div
      data-slot="field"
      className={cn(themeClassName, "mx-auto w-full border-b pb-2 lg:h-8.75 text-start")}>
      <PopoverTrigger>
        <Button noStyle
          id="date-picker-range"
          className="justify-start px-2.5 font-normal text-nowrap"
        >
          <DateRangeDisplay >
            {dictionary["date.pickDate"]}
          </DateRangeDisplay>
        </Button>
        <Popover className="w-auto p-0" placement="bottom start">
          <RangeCalendar  numberOfMonths={2} />
        </Popover>
      </PopoverTrigger>
    </div>
    </DateProvider>
  )
}

export  {DatePickerWithRange}