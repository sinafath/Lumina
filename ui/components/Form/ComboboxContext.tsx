"use client"

import * as React from "react"
import { useComboboxAnchor } from "@/ui/shadcn/combobox"

type Anchor = ReturnType<typeof useComboboxAnchor>

type ComboboxContextValue = { anchor: Anchor }
const ComboboxContext = React.createContext<ComboboxContextValue | null>(null)

export function ComboboxProvider({ children }: { children: React.ReactNode }) {
    const anchor = useComboboxAnchor()
  
  return <ComboboxContext.Provider value={{ anchor }}>{children}</ComboboxContext.Provider>
}

export function useComboboxContext() {
  const ctx = React.useContext(ComboboxContext)
  if (!ctx) throw new Error("useComboboxContext must be used within ComboboxProvider")
  return ctx
}