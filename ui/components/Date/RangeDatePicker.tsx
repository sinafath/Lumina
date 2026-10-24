"use client"

import * as React from "react"
import { getLocalTimeZone } from "@internationalized/date"
import type{  DateRange } from "react-aria-components"
import { Button } from "@/ui/shadcn/button"
import { RangeCalendar } from "@/ui/shadcn/calendar"
import { Popover, PopoverTrigger } from "@/ui/shadcn/popover"
import { cn } from "cn"

type DatePickerWithRangeProps = {
  theme?: "dark" | "light"
}

const locales = { fa: "fa-IR", en: "en-US" }
export function DatePickerWithRange({ theme = "light" }: DatePickerWithRangeProps) {
  const [date, setDate] = React.useState<DateRange | undefined>()
  const themeClassName = theme === "light" ?
    ` border-gray-400 text-white placeholder:text-gray-200` :
    `border-gray-800 text-black placeholder:text-gray-900`
  return (
    <div
      data-slot="field"
      className={cn(themeClassName, "mx-auto w-full border-b pb-2 lg:h-8.75 text-start")}>
      <PopoverTrigger>
        <Button noStyle
          id="date-picker-range"
          className="justify-start px-2.5 font-normal text-nowrap"
        >
          {date?.start && date.end ? (
            new Intl.DateTimeFormat("fa-IR", {
              dateStyle: "medium",
            }).formatRange(
              date.start.toDate(getLocalTimeZone()),
              date.end.toDate(getLocalTimeZone())
            )
          ) : (
            <span>Pick a date</span>
          )}
        </Button>
        <Popover className="w-auto p-0" placement="bottom start">
          <RangeCalendar value={date} onChange={setDate} numberOfMonths={2} />
        </Popover>
      </PopoverTrigger>
    </div>
  )
}
