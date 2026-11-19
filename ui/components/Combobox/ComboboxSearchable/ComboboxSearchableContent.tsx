"use client";

import {
  ComboboxChips,
  ComboboxContent,
} from "@/ui/components/Base/combobox";
import { cn } from "@/ui/lib/utils";
import ComboboxChipList from "../ComboboxChipList";
import ComboboxClient from "./ComboboxClient";
import {
  ComboboxSearchableProvider,
} from "./ComboboxSearchableContext";
import SearchableComboboxList from "./SearchableComboboxList";
import ComboboxChipsInputSearchable from "./ComboboxChipsInputSearchable";
import type { ComboboxSearchableProps } from "./ComboboxSearchable";
const themeStyles = {
  light: "border-gray-400 text-white placeholder:text-gray-200",
  dark: "border-gray-800 text-black placeholder:text-gray-900",
};

function ComboboxSearchableContent({
  messages,
  placeholder,
  name,
  theme = "light",
  action,
}: ComboboxSearchableProps) {
  return (
    <ComboboxSearchableProvider action={action} name={name}>
      <ComboboxClient selectionMode="multiple" allowsEmptyCollection>
        <ComboboxChips
          className={cn(
            themeStyles[theme],
            "mx-0 bg-transparent border-b pb-2 text-start lg:h-8.75",
          )}
        >
          <ComboboxChipList />
          <ComboboxChipsInputSearchable
            placeholder={placeholder}
            className="placeholder:text-gray-200"
          />
        </ComboboxChips>
        <ComboboxContent className="border border-gray-400">
          <SearchableComboboxList {...messages} />
        </ComboboxContent>
      </ComboboxClient>
    </ComboboxSearchableProvider>
  );
}

export default ComboboxSearchableContent;
