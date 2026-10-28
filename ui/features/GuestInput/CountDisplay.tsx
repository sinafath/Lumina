
"use client"

import { useGuest } from "./GuestContext"
import { Field } from "./GuestPopover"

type CountDisplayProps = {
  field: Field
}

 function CountDisplay({ field }: CountDisplayProps) {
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
export default CountDisplay