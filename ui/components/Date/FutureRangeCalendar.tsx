"use client"

import { getLocalTimeZone, today } from "@internationalized/date"
import { RangeCalendar } from "@/ui/components/Base/calendar"
import { useCalendar } from "./CalendarProvider"
import { toGregorian, toPersian } from "@/ui/lib/localization/toCalendar"

function FutureRangeCalendar() {
  const {calendar}=useCalendar()
  const minDate = today(getLocalTimeZone())
  return <RangeCalendar minValue={calendar ==="persian" ? toPersian(minDate) 
    : toGregorian(minDate)} numberOfMonths={12} />
}

export default FutureRangeCalendar
