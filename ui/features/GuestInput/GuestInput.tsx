import {
  Combobox,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
} from "@/ui/shadcn/combobox"
import { cn } from "cn"
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries"
import ComboboxChipList from "@/ui/components/Combobox/ComboboxChipList"
import ComboboxList from "@/ui/components/Combobox/ComboboxList"
import { themeType } from "@/ui/components/Input/theme"
import GuestChipList from "./ComboboxChipList"

type ComboboxMultipleProps = {
  placeholder: string
  theme?: themeType
}
 async function GuestInput({ placeholder, theme = "light" }: ComboboxMultipleProps) {
   const { dictionary } = await getCurrentDictionary()
  const themeClassName = theme === "light" ?
    ` border-gray-400 text-white placeholder:text-gray-200 ` :
    `border-gray-800 text-black placeholder:text-gray-900`
  return (
    <Combobox
      selectionMode="multiple"
      allowsEmptyCollection
      

    >
      <ComboboxChips
        className={cn(themeClassName,
          `thin-scroll overflow-x-hidden overflow-y-hidden 
       lg:max-w-36 bg-transparent mx-auto w-full border-b pb-2 lg:h-8.75 text-start`)}
       
      >
        <GuestChipList />
        <ComboboxChipsInput placeholder={placeholder}  className={`placeholder:text-gray-200`} />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxList >
          <ComboboxEmpty>{dictionary["combobox.noItemsFound"]}</ComboboxEmpty>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
export default GuestInput