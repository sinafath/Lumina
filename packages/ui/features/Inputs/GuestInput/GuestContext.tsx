
"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { DialogTrigger } from "@/ui/components/Base/DialogTrigger"
import { useControllerForm } from "@/ui/components/Form/FormAppContext"

type GuestCounts = {
  adults: number
  children: number
}

const initialCounts: GuestCounts = {
  adults: 0,
  children: 0,
}

interface GuestContextValue {
  counts: GuestCounts
  error?: string
  updateCount: (key: keyof GuestCounts, delta: number) => void
  closePopover: () => void
}

const GuestContext = createContext<GuestContextValue | undefined>(undefined)

const countFromValue = (value: unknown) => {
  const count = Number(value ?? 0)
  return Number.isFinite(count) ? count : 0
}

const countsFromValue = (value: unknown): GuestCounts => {
  const guests = value !== null && typeof value === "object" ? value : initialCounts
  return {
    adults: countFromValue("adults" in guests ? guests.adults : initialCounts.adults),
    children: countFromValue("children" in guests ? guests.children : initialCounts.children),
  }
}

const errorMessageFrom = (error: unknown): string | undefined => {
  if (error === null || typeof error !== "object") return undefined

  const message = "message" in error ? error.message : undefined
  if (typeof message === "string") return message

  return (
    errorMessageFrom("adults" in error ? error.adults : undefined) ??
    errorMessageFrom("children" in error ? error.children : undefined)
  )
}

const rowConfig = (key: keyof GuestCounts, counts: GuestCounts) => {
  if (key === "adults") {
    return { min: counts.children > 0 ? 1 : 0, max: 9 }
  }
  return { min: 0, max: counts.adults === 0 ? 0 : 9 }
}

function GuestProvider({ children }: { children: ReactNode }) {
  const { field, fieldState } = useControllerForm("guests")
  const [isOpen, setIsOpen] = useState(false)
  const counts = countsFromValue(field.value)
  const error = errorMessageFrom(fieldState.error)
  const closePopover = () => setIsOpen(false)

  const updateCount = (key: keyof GuestCounts, delta: number) => {
    const { min = 0, max = 9 } = rowConfig(key, counts)
    const value = Math.min(max, Math.max(min, counts[key] + delta))
    field.onChange({ ...counts, [key]: value })
  }

  return (
    <GuestContext.Provider value={{ counts, error, updateCount, closePopover }}>
      <DialogTrigger isOpen={isOpen} onOpenChange={setIsOpen}>
        {children}
      </DialogTrigger>
    </GuestContext.Provider>
  )
}

function useGuest() {
  const context = useContext(GuestContext)
  if (context === undefined) {
    throw new Error("useGuest must be used within a GuestProvider")
  }
  return context
}
export default GuestProvider
export {useGuest}