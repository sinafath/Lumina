"use client"

import { getLocalTimeZone } from "@internationalized/date"
import { useCalendar } from "./CalendarProvider"
import type { ReactNode } from "react"
import { useDate } from "./DateProvider"

type DateRangeDisplayProps = {
  children: ReactNode
}

export function DateRangeDisplay({ children }: DateRangeDisplayProps) {
  const {locale, calendar } = useCalendar()
  const { value } = useDate()
  if (!value?.start || !value.end) {
    return <span className="text-base">{children}</span>
  }

  const fmt = new Intl.DateTimeFormat(locale, {
    calendar,
    month: "short",
    day: "numeric",
  })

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