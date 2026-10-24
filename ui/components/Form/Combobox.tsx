import * as React from "react"
import {
  Combobox,
  ComboboxChips,
  ComboboxContent,
  ComboboxEmpty,
} from "@/ui/shadcn/combobox"
import { ComboboxValue } from "./ComboboxValue"
import { ComboboxList } from "./ComboboxList"
import { themeType } from "./theme"
import { cn } from "cn"
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries"
import { ComboboxProvider } from "./ComboboxContext"

const frameworks = [
  "Next.js",
  "SvelteKit",
  "Nuxt.js",
  "Remix",
  "Astro",
] as const

type ComboboxMultipleProps = { placeholder: string, theme?: themeType }

export async function ComboboxMultiple({ placeholder, theme = "light" }: ComboboxMultipleProps) {
  const { dictionary } = await getCurrentDictionary()
  const themeClass = theme === "light" ?
    ` border-gray-400 text-gray-200` :
    `border-gray-800 text-gray-900`
  return (
    <ComboboxProvider>
        <Combobox
          multiple
          items={frameworks}  
        >
          <ComboboxChips  className={cn(`border-0 border-b pb-2 w-full min-w-0 lg:py-0  overflow-x-auto flex-nowrap no-scrollbar
        lg:h-8.75 text-start 
         `, themeClass)}>
            <ComboboxValue placeholder={placeholder}/>
          </ComboboxChips>
          <ComboboxContent >
            <ComboboxEmpty>{dictionary["combobox.noItemsFound"]}</ComboboxEmpty>
            <ComboboxList items={frameworks}/>
          </ComboboxContent>
        </Combobox>
    </ComboboxProvider>
  )
}

export default ComboboxMultiple
