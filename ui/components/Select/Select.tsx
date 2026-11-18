import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/components/Base/select"
import { cn } from "cn"
import { themeType } from "../Input/theme"

const items = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
  { label: "Grapes", value: "grapes" },
  { label: "Pineapple", value: "pineapple" },
]

type SelectProps = {
  theme?: themeType
  placeholder:string
}

export function SelectDemo({theme="light",placeholder}:SelectProps) {
    
  const themeClassName = theme === "light" ?
    ` border-gray-400 text-white placeholder:text-gray-200 ` :
    `border-gray-800 text-black placeholder:text-gray-900`
  return (
    <Select placeholder={placeholder} className="w-full lg:h-8.75 ">
      <SelectTrigger  className={cn(themeClassName, " bg-transparent mx-auto w-full border-b pb-2 lg:h-full text-start")}>
        <SelectValue  className={`text-gray-200`}/>
      </SelectTrigger>
      <SelectContent className=" border border-gray-400 ">
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} id={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
