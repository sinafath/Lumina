"use client"

import type { Locale } from "@/ui/lib/i18n/types"
import SetState from "@/ui/lib/type"
import { PersianCalendar } from "@internationalized/date"
import { useState, createContext, useContext, type ReactNode } from "react"
import { I18nProvider, type DateRange } from "react-aria-components"

interface DateProviderProps {
  children: ReactNode
  locale: Locale
}
type calendar = "persian" | "gregory"
interface DateContextValue {
  date: DateRange | undefined
  calendar: calendar
  setDate: SetState<DateRange | undefined>
  locale: Locale
  setCalendar: SetState<calendar>
}

const DateContext = createContext<DateContextValue | undefined>(undefined)
const locales = { fa: "fa-IR", en: "en-US" }
PersianCalendar
export function DateProvider({ children, locale }: DateProviderProps) {
  const [date, setDate] = useState<DateRange | undefined>()
  const [calendar, setCalendar] = useState<calendar>(locale === "en" ? "gregory" : "persian")
  const localeWithCalendar = new Intl.Locale(locales[locale],
    {
      calendar,
      script: locale === "en" ? "Latn" : "Arab",
    }
  ).toString()
  return (
    <I18nProvider locale={localeWithCalendar}>
      <DateContext.Provider value={{ date, setDate, locale, calendar, setCalendar }}>
        {children}
      </DateContext.Provider>
    </I18nProvider>
  )
}

export function useDate() {
  const context = useContext(DateContext)
  if (context === undefined) {
    throw new Error("useDate must be used within a DateProvider")
  }
  return context
}
