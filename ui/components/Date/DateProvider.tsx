"use client"

import SetState, { hasChildren } from "@/ui/lib/type"
import { useState, createContext, useContext, useEffect } from "react"
import { type DateRange } from "react-aria-components"
import { useControllerForm } from "../Form/FormAppContext"

interface DateContextValue {
  date: DateRange | undefined
  setDate: SetState<DateRange | undefined>
}

const DateContext = createContext<DateContextValue | undefined>(undefined)

export function DateProvider({ children }: hasChildren) {
  const {
    field: { value, onChange }
  } = useControllerForm("dateRange")

  const [date, setDate] = useState<DateRange | undefined>(value)
  useEffect(() => {
    setDate(value)
  }, [value])
  const handleDateChange: SetState<DateRange | undefined> = (newDate) => {
    setDate(newDate)
    onChange(newDate)
  }

  return (
    <DateContext.Provider
      value={{
        date,
        setDate: handleDateChange,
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