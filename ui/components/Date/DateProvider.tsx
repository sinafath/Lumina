"use client"

import SetState, { hasChildren } from "@/ui/lib/type"
import { createContext, useContext, useState } from "react"
import { type DateRange } from "react-aria-components/DateRangePicker"
import { useControllerForm } from "../Form/FormAppContext"

interface DateContextValue {
  value: DateRange | undefined
  onChange: SetState<DateRange | undefined>
  pendingStart: DateRange["start"] | null
  setPendingStart: SetState<DateRange["start"] | null>
}

const DateContext = createContext<DateContextValue | undefined>(undefined)

export function DateProvider({ children }: hasChildren) {
  const [pendingStart, setPendingStart] = useState<DateRange["start"] | null>(null)
  const {
    field: { value, onChange }
  } = useControllerForm("dateRange")

  const handleChange: SetState<DateRange | undefined> = (nextValue) => {
    setPendingStart(null)
    onChange(nextValue)
  }

  return (
    <DateContext.Provider
      value={{
        value,
        onChange: handleChange,
        pendingStart,
        setPendingStart,
      }}
    >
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