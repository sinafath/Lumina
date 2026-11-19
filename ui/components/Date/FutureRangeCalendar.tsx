"use client"

import { getLocalTimeZone, GregorianCalendar, PersianCalendar, toCalendar, today } from "@internationalized/date"
import { RangeCalendar } from "@/ui/components/Base/calendar"
import { useCalendar } from "./CalendarProvider"
import { toGregorian, toPersian } from "@/ui/lib/date/toCalendar"

function FutureRangeCalendar() {
  const {calendar}=useCalendar()
  const minDate = today(getLocalTimeZone())
  return <RangeCalendar minValue={calendar ==="persian" ? toPersian(minDate) : toGregorian(minDate)} numberOfMonths={2} />
}

export default FutureRangeCalendar
