"use client"

import  {useState} from "react"
import { type DateRange } from "react-day-picker"
import { Button  } from "@base-ui/react/button"
import { Calendar } from "@/ui/shadcn/calendar"
import { Field } from "@/ui/shadcn/field"
import { Popover, PopoverTrigger, PopoverContent } from "@/ui/shadcn/popover"
import { cn } from "cn"

export function DatePickerWithRange() {
  const [date, setDate] = useState<DateRange | undefined>(undefined)

  return (
    <Field className="mx-auto w-full lg:max-w-33 ">
      <Popover>
        <PopoverTrigger
          render={(props) => (
            <Button
              {...props}
              id="date-picker-range"
              className={cn(`text-base border-b pb-2  lg:h-8.75 text-start border-gray-400
                text-gray-200 placeholder:text-gray-200 whitespace-nowrap overflow-x-auto 
                overflow-y-hidden no-scrollbar
               
              `) } >
              {date?.from && date.to ? (
                new Intl.DateTimeFormat(undefined, {
                  dateStyle: "long",
                }).formatRange(date.from, date.to)
              ) : (
                <span className="text-start">date</span>
              )}
            </Button>
          )}
        />
        <PopoverContent className="w-auto p-0">
          <Calendar mode="range" selected={date} onSelect={setDate} numberOfMonths={2} />
        </PopoverContent>
      </Popover>
    </Field>
  )
}
