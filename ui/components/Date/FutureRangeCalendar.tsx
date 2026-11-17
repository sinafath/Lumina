"use client"

import { getLocalTimeZone, today } from "@internationalized/date"
import { RangeCalendar } from "@/ui/shadcn/calendar"

function FutureRangeCalendar() {
  return <RangeCalendar minValue={today(getLocalTimeZone())} numberOfMonths={2} />
}

export default FutureRangeCalendar
