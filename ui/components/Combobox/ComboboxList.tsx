"use client"
import {  ComboboxList as ComboboxListBase } from "@/ui/components/Base/combobox"
import { ReactNode } from "react"
export const frameworks = [
  "Next.js",
  "SvelteKit",
  "Nuxt.js",
  "Remix",
  "Astro",
] as const

type ComboboxListProps = {
  children: ReactNode,
  list:ReactNode
}

function ComboboxList({ children,list }: ComboboxListProps) {
  return (
    <ComboboxListBase
      renderEmptyState={() => <>{children}</>}
    >
  {list}
    </ComboboxListBase>
  )
}
export default ComboboxList