"use client"

import type { Locale } from "@/ui/lib/i18n/types"
import SetState from "@/ui/lib/type"
import { PersianCalendar } from "@internationalized/date"
import { useState, createContext, useContext, type ReactNode } from "react"
import { I18nProvider, type DateRange } from "react-aria-components"

interface CalendarProviderProps {
  children: ReactNode
  locale: Locale
}
type calendar = "persian" | "gregory"
interface DateContextValue {
  calendar: calendar
  locale: Locale
  setCalendar: SetState<calendar>
}

const DateContext = createContext<DateContextValue | undefined>(undefined)
const locales = { fa: "fa-IR", en: "en-US" }
PersianCalendar
export function CalendarProvider({ children, locale }: CalendarProviderProps) {
  const [calendar, setCalendar] = useState<calendar>(locale === "en" ? "gregory" : "persian")
  const localeWithCalendar = new Intl.Locale(locales[locale],
    {
      calendar,
      script: locale === "en" ? "Latn" : "Arab",
    }
  ).toString()
  return (
    <I18nProvider locale={localeWithCalendar}>
      <DateContext.Provider value={{locale, calendar, setCalendar }}>
        {children}
      </DateContext.Provider>
    </I18nProvider>
  )
}

export function useCalendar() {
  const context = useContext(DateContext)
  if (context === undefined) {
    throw new Error("useCalendar must be used within a CalendarProvider")
  }
  return context
}
