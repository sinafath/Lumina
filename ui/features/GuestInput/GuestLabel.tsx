
"use client"

import { type ReactNode } from "react"
import { useGuest } from "./GuestContext"

export function GuestLabel({ children }: { children: ReactNode }) {
  const { counts } = useGuest()
  const guestLabel = [
    `${counts.adults} ${counts.adults === 1 ? "adult" : "adults"}`,
    ...(counts.children
      ? [
        `${counts.children} ${counts.children === 1 ? "child" : "children"
        }`,
      ]
      : []),
  ].join(" · ")
  return (
    (counts.adults + counts.children) > 0 ? guestLabel : children
  )
}
