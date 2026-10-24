"use client"


import {
  Combobox,
  ComboboxChip,
  ComboboxChipList,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
} from "@/ui/shadcn/combobox"
import { themeType } from "../Input/theme"
import { cn } from "cn"

const frameworks = [
  "Next.js",
  "SvelteKit",
  "Nuxt.js",
  "Remix",
  "Astro",
] as const

type ComboboxMultipleProps ={
    placeholder:string
  theme?: themeType
}
export function ComboboxMultiple({placeholder,theme="light"}:ComboboxMultipleProps) {
     const themeClassName = theme === "light" ?
    ` border-gray-400 text-white placeholder:text-gray-200 ` :
    `border-gray-800 text-black placeholder:text-gray-900`
  return (
    <Combobox
      aria-label="Frameworks"
      selectionMode="multiple"
      defaultValue={[frameworks[0]]}
      allowsEmptyCollection
    >
      <ComboboxChips       className={cn(themeClassName, "thin-scroll overflow-x-auto overflow-y-hidden lg:max-w-36 bg-transparent mx-auto w-full border-b pb-2 lg:h-8.75 text-start")}
>
        <ComboboxChipList<{ name: string }>>
          {(value) => <ComboboxChip id={value.name}>{value.name}</ComboboxChip>}
        </ComboboxChipList>
        <ComboboxChipsInput />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxList
          renderEmptyState={() => (
            <ComboboxEmpty>No items found.</ComboboxEmpty>
          )}
        >
          {frameworks.map((item) => (
            <ComboboxItem key={item} id={item} value={{ name: item }}>
              {item}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
