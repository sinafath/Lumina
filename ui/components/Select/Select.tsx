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
  theme?: themeType;
  placeholder: string;
};

const items = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
  { label: "Grapes", value: "grapes" },
  { label: "Pineapple", value: "pineapple" },
];

function Select({ theme = "light", placeholder }: SelectDemoProps) {
  const themeClassName =
    theme === "light"
      ? "border-gray-400 text-white placeholder:text-gray-200"
      : "border-gray-800 text-black placeholder:text-gray-900";

  return (
    <SelectBase placeholder={placeholder} className="w-full lg:h-8.75">
      <SelectTrigger
        className={cn(
          themeClassName,
          "mx-auto w-full border-b bg-transparent pb-2 text-start lg:h-full",
        )}
      >
        <SelectValue className="text-gray-200" />
      </SelectTrigger>
      <SelectContent className="border border-gray-400">
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} id={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </SelectBase>
  );
}

export default Select;
