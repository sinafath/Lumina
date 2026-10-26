"use client"

import { getLocalTimeZone } from "@internationalized/date"
import { useDate } from "./DateProvider"
import type { ReactNode } from "react"
import { Locale } from "@/ui/lib/i18n/types"

type DateRangeDisplayProps= {
  children:ReactNode
}
const locales = { fa: "fa-IR", en: "en-US" }

export function DateRangeDisplay({children}:DateRangeDisplayProps) {
  const { date ,locale,calendar} = useDate()
  if (!date?.start || !date.end) {
    return <span className="text-base">{children}</span>
  }
  return (
    new Intl.DateTimeFormat(locales[locale], {
      dateStyle : "short",
      year:"2-digit",
      calendar
      
    }).formatRange(
      date.start.toDate(getLocalTimeZone()),
      date.end.toDate(getLocalTimeZone())
    )
  )
}
