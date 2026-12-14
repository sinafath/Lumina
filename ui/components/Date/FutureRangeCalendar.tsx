"use client"

import { getLocalTimeZone, today } from "@internationalized/date"
import { RangeCalendar } from "@/ui/components/Base/calendar"
import { useCalendar } from "./CalendarProvider"
import { toGregorian, toPersian } from "@/ui/lib/localization/toCalendar"
import { useMedia } from "@/ui/lib/hooks/useMedia"

function FutureRangeCalendar() {
  const {calendar}=useCalendar()
  const isMd = useMedia("md")
  const minDate = today(getLocalTimeZone())
  return <RangeCalendar minValue={calendar ==="persian" ? toPersian(minDate) 
    : toGregorian(minDate)} numberOfMonths={isMd ? 2 : 9} />
}

export default FutureRangeCalendar
