"use client"

import SetState, { hasChildren } from "@/ui/lib/type"
import { useState, createContext, useContext, useEffect } from "react"
import { type DateRange } from "react-aria-components/DateRangePicker"
import { useControllerForm } from "../Form/FormAppContext"

interface DateContextValue {
  value: DateRange | undefined
  onChange: SetState<DateRange | undefined>
}

const DateContext = createContext<DateContextValue | undefined>(undefined)

export function DateProvider({ children }: hasChildren) {
  const {
    field: { value, onChange }
  } = useControllerForm("dateRange")

  return (
    <DateContext.Provider
      value={{
        value,
        onChange,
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