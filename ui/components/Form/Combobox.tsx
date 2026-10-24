"use client"

import * as React from "react"

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/ui/shadcn/combobox"
import { themeType } from "./theme"
import { cn } from "cn"
import { ComboboxProvider } from "./ComboboxContext"

const frameworks = [
  "Next.js",
  "SvelteKit",
  "Nuxt.js",
  "Remix",
  "Astro",
] as const


type ComboboxMultipleProps = { placeholder: string, theme?: themeType }
export function ComboboxMultiple({ placeholder, theme = "light" }: ComboboxMultipleProps) {
  const themeClass = theme === "light" ?
    ` border-gray-400 text-gray-200` :
    `border-gray-800 text-gray-900`
  return (
    <ComboboxProvider>
        <Combobox
          multiple
          items={frameworks}
          
        >
          <ComboboxChips  className={cn(`border-0 border-b pb-2 w-full min-w-0 py-0 
        lg:h-8.75 text-start 
         `, themeClass)}>
            <ComboboxValue placeholder={placeholder}>
              {(values) => (
                <React.Fragment>
                  {values.map((value: string) => (
                    <ComboboxChip key={value}>{value}</ComboboxChip>
                  ))}
                  <ComboboxChipsInput />
                </React.Fragment>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent >
            <ComboboxEmpty>No items found.</ComboboxEmpty>
            <ComboboxList>
              {(item) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
    </ComboboxProvider>
  )
}

export default ComboboxMultiple