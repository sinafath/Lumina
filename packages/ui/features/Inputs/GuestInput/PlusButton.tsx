
"use client"

import { Button as AriaButton } from "react-aria-components/Button"
import { PiPlus } from "@/ui/components/Icons"
import { useGuest } from "./GuestContext"
import { Field } from "./GuestPopover"

type PlusButtonProps = {
  field: Field
}

export function PlusButton({ field }: PlusButtonProps) {
  const { counts, updateCount } = useGuest()
  const value = counts[field]
  const max = field === "adults" ? 9 : (counts.adults === 0 ? 0 : 9)

  return (
    <AriaButton
      aria-label={`Increase ${field}`}
      isDisabled={value >= max}
      onPress={() => updateCount(field, 1)}
      className="
        flex size-9 items-center justify-center
        rounded-full border border-input
        transition-colors hover:bg-accent
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-ring
        disabled:cursor-not-allowed
        disabled:opacity-40
      "
    >
      <PiPlus className="size-4" />
    </AriaButton>
  )
}
