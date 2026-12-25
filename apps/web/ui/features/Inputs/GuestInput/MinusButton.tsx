
"use client"

import { AriaButton } from "@/ui/components/Base/reactAria"
import { PiMinus } from "@/ui/components/Icons"
import { useGuest } from "./GuestContext"

type MinusButtonProps = {
  field: "adults" | "children"
}

export function MinusButton({ field }: MinusButtonProps) {
  const { counts, updateCount } = useGuest()
  const value = counts[field]
  const min = field === "adults" ? (counts.children > 0 ? 1 : 0) : 0

  return (
    <AriaButton
      isDisabled={value <= min}
      onPress={() => updateCount(field, -1)}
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
      <PiMinus className="size-4" />
    </AriaButton>
  )
}
