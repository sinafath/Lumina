
"use client"

import { useGuest } from "./GuestContext"

type CountDisplayProps = {
  field: "adults" | "children"
}

export function CountDisplay({ field }: CountDisplayProps) {
  const { counts } = useGuest()

  return (
    <span
      aria-live="polite"
      className="w-5 text-center text-sm tabular-nums"
    >
      {counts[field]}
    </span>
  )
}
