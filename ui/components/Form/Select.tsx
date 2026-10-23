import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/ui/shadcn/select"
import{ themeType } from "./theme"
import { cn } from "cn"


type  SelectGroupsProps = { placeholder: string, theme?: themeType }
export function SelectGroups({ placeholder, theme = "light" }: SelectGroupsProps) {
    const items = [
        { label: "Apple", value: "apple" },
        { label: "Banana", value: "banana" },
        { label: "Blueberry", value: "blueberry" },
        { label: "Grapes", value: "grapes" },
        { label: "Pineapple", value: "pineapple" },
    ]
    const themeClass = theme === "light" ?
    ` border-gray-400 text-gray-200` :
    `border-gray-800 text-gray-900`
    return (
        <Select>
            <SelectTrigger className={cn(`border-0 border-b pb-2 w-full
      lg:h-8.75 text-start 
       `, themeClass)} >
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent  alignItemWithTrigger={false} >
                <SelectGroup>
                    {items.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
