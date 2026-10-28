
"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type GuestCounts = {
  adults: number
  children: number
}

const initialCounts: GuestCounts = {
  adults: 0,
  children: 0
}

interface GuestContextValue {
  counts: GuestCounts
  updateCount: (key: keyof GuestCounts, delta: number) => void
}

const GuestContext = createContext<GuestContextValue | undefined>(undefined)

const rowConfig = (key: keyof GuestCounts, counts: GuestCounts) => {
  if (key === "adults") {
    return { min: counts.children > 0 ? 1 : 0, max: 9 }
  }
  return { min: 0, max: counts.adults === 0 ? 0 : 9 }
}

 function GuestProvider({ children }: { children: ReactNode }) {
  const [counts, setCounts] = useState(initialCounts)

  const updateCount = (key: keyof GuestCounts, delta: number) => {
    setCounts((current) => {
      const { min = 0, max = 9 } = rowConfig(key, current)
      return {
        ...current,
        [key]: Math.min(max, Math.max(min, current[key] + delta))
      }
    })
  }

  return (
    <GuestContext.Provider value={{ counts, updateCount }}>
      {children}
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