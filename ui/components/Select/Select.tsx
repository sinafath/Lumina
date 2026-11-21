"use client";

import {
  Select as SelectBase,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/components/Base/select";
import { cn } from "cn";
import type { themeType } from "../Input/theme";

export type SelectDemoProps = {
  color?: themeType;
  placeholder: string;
};

const items = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
  { label: "Grapes", value: "grapes" },
  { label: "Pineapple", value: "pineapple" },
];
const colorStyles = {
  white: "border-gray-400 text-white placeholder:text-gray-200",
  black: "border-gray-800 text-black placeholder:text-gray-900"
}
const colorSelectedValue = {
  white: "text-gray-200",
  black: "black"
}
const colorSelectContent = {
  white: "border border-gray-400 ",
  black: "border bg-primary-200 border-gray-900"
}
const colorSelectedItem = {
  black: `text-gray-900 hover:text-black  
              focus:text-black not-data-[variant=destructive]:focus:**:text-black 
              data-focused:bg-primary-300 data-focused:text-black focus:bg-transparent `,
  white: ""
}
function Select({ color = "white", placeholder }: SelectDemoProps) {
  return (
    <SelectBase placeholder={placeholder} className="w-full lg:h-8.75">
      <SelectTrigger
      color={color}
        className={cn(
          colorStyles[color],
          "mx-auto w-full border-b bg-transparent pb-2 text-start lg:h-full",
        )}
      >
        <SelectValue className={colorSelectedValue[color]} />
      </SelectTrigger>
      <SelectContent className={colorSelectContent[color]}>
        <SelectGroup>
          {items.map((item) => (
            <SelectItem className={colorSelectedItem[color]}
             key={item.value} id={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </SelectBase>
  );
}

export default Select;
