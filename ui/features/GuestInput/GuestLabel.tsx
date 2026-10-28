"use client"

import { type ReactNode } from "react"
import { useGuest } from "./GuestContext"

type GuestLabelProps = {
  children: ReactNode,
  label: {
    adult: string
    adults: string
    child: string
    children: string
  }
}
 function GuestLabel({
  children,
  label: { adult, adults, child, children: childrenLabel },
}: GuestLabelProps) {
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
    (counts.adults + counts.children) > 0 ? guestLabel : children
  )
}
export default GuestLabel