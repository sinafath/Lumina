"use client"
import { ComboboxItem, ComboboxList as ComboboxListBase } from "@/ui/shadcn/combobox"
import { ReactNode } from "react"
export const frameworks = [
  "Next.js",
  "SvelteKit",
  "Nuxt.js",
  "Remix",
  "Astro",
] as const

type ComboboxListProps = {
  children: ReactNode
}

function ComboboxList({ children }: ComboboxListProps) {
  return (
    <ComboboxListBase
    
      renderEmptyState={() => <>{children}</>}
    >
      {frameworks.map((item) => (
        <ComboboxItem key={item} id={item} value={{ name: item }}>
          {item}
        </ComboboxItem>
      ))}
    </ComboboxListBase>
  )
}
export default ComboboxList