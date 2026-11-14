"use client"

import type { Locale } from "@/ui/lib/i18n/types"
import SetState, { hasChildren } from "@/ui/lib/type"
import { PersianCalendar } from "@internationalized/date"
import { useState, createContext, useContext, type ReactNode } from "react"
import { type DateRange } from "react-aria-components"

interface DateContextValue {
  date: DateRange | undefined
  setDate: SetState<DateRange | undefined>
}

const DateContext = createContext<DateContextValue | undefined>(undefined)
PersianCalendar
export function DateProvider({ children }: hasChildren) {
  const [date, setDate] = useState<DateRange | undefined>()
  return (
      <DateContext.Provider value={{ date, setDate }}>
        {children}
      </DateContext.Provider>
  )
}

export function useDate() {
  const context = useContext(DateContext)
  if (context === undefined) {
    throw new Error("useDate must be used within a DateProvider")
  }
  return context
}
