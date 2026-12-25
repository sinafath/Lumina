"use client"

import { type ReactNode } from "react"
import { useGuest } from "./GuestContext"
import { useDictionary } from "@/ui/lib/hooks/useDictionary"


function GuestLabel() {
  const {
    dictionary: {
      common: { guests },
      guest: { adult, adults, child, children: childrenLabel },
    }
  } = useDictionary()
  const { counts } = useGuest()
  const guestLabel = [
    `${counts.adults} ${counts.adults === 1 ? adult : adults}`,
    ...(counts.children
      ? [
        `${counts.children} ${counts.children === 1 ? child : childrenLabel}`,
      ]
      : []),
  ].join(" · ")
  return (
    (counts.adults + counts.children) > 0 ? guestLabel : <span
      className="text-base h-6.75">{guests}</span>
  )
}
export default GuestLabel