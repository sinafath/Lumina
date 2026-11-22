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
import { useControllerForm } from "../Form/FormAppContext";

export type SelectDemoProps = {
  color?: themeType;
  placeholder: string;
  name: string;
  items?: readonly {
    label: string;
    value: string;
  }[];
};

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
function Select({ color = "white", placeholder, name, items = [] }: SelectDemoProps) {
  const {
    field,
    fieldState: { error },
  } = useControllerForm(name);

  return (
    <SelectBase
      name={field.name}
      placeholder={placeholder}
      selectedKey={
        field.value == null || field.value === "" || field.value === "none"
          ? null
          : String(field.value)
      }
      onSelectionChange={(key) => field.onChange(String(key))}
      onBlur={field.onBlur}
      aria-invalid={!!error}
      className="w-full lg:h-8.75"
    >
      <SelectTrigger
        color={color}
        aria-invalid={!!error}
        className={cn(
          colorStyles[color],
          "mx-auto w-full border-b bg-transparent pb-2 text-start lg:h-full",
          error && "border-red-500",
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
