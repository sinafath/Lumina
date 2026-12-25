"use client"

import { getLocalTimeZone } from "@internationalized/date"
import { useCalendar } from "./CalendarProvider"
import type { ReactNode } from "react"
import { useDate } from "./DateProvider"
import { useDictionary } from "@/ui/lib/hooks/useDictionary"

type DateRangeDisplayProps = {
  children: ReactNode
}

export function DateRangeDisplay({ children }: DateRangeDisplayProps) {
  const {locale, calendar } = useCalendar()
  const { value, pendingStart } = useDate()
  const { dictionary } = useDictionary()
  const fmt = new Intl.DateTimeFormat(locale, {
    calendar,
    month: "short",
    day: "numeric",
  })

  if (!value?.start || !value.end) {
    const start = value?.start ?? pendingStart

    return (
      <>
        <span className="text-md md:hidden">
          {start
            ? fmt.format(start.toDate(getLocalTimeZone()))
            : dictionary.common.checkIn}
          {" · "}
          {dictionary.common.checkOut}
        </span>
        <span className="hidden text-base md:inline">{children}</span>
      </>
    )
  }

  function formatRangeNoYear(start: Date, end: Date) {
    const a = fmt.format(start)
    const b = fmt.format(end)
    if (a === b) return a
    const separator = locale.startsWith("fa") ? " تا " : " – "
    return `${a}${separator}${b}`
  }

  return (
    <>
      {formatRangeNoYear(
        value.start.toDate(getLocalTimeZone()),
        value.end.toDate(getLocalTimeZone())
      )}
    </>
  )
}