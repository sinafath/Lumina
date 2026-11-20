"use client";

import {
  ComboboxChips,
  ComboboxContent,
} from "@/ui/components/Base/combobox";
import { cn } from "@/ui/lib/utils";
import Combobox from "./Combobox";
import {
  ActionType,
  ComboboxSearchableProvider,
} from "./ComboboxSearchableContext";
import SearchableComboboxList, { SearchableComboboxListProps } from "./SearchableComboboxList";
import ComboboxChipsInputSearchable from "./ComboboxChipsInputSearchable";
import { ComboboxChip, ComboboxChipList } from "@/ui/components/Base/combobox"

import { themeType } from "../../Input/theme";
export type ComboboxSearchableProps = {
  messages: SearchableComboboxListProps;
  placeholder: string;
  name: string;
  theme?: themeType;
  action: ActionType;
};
const themeStyles = {
  white: "border-gray-400 text-white placeholder:text-gray-200",
  black: "border-gray-800 text-black placeholder:text-gray-900",
};

function ComboboxSearchable({
  messages,
  placeholder,
  name,
  theme = "white",
  action,
}: ComboboxSearchableProps) {
  return (
    <ComboboxSearchableProvider action={action} name={name}>
      <Combobox selectionMode="multiple" allowsEmptyCollection>
        <ComboboxChips
          className={cn(
            themeStyles[theme],
            "mx-0 bg-transparent border-b pb-2 text-start lg:h-8.75",
          )}
        >
          <ComboboxChipList<{ name: string }>>
            {(value) => <ComboboxChip id={value.name}>{value.name}</ComboboxChip>}
          </ComboboxChipList>
          <ComboboxChipsInputSearchable
            placeholder={placeholder}
            className="placeholder:text-gray-200"
          />
        </ComboboxChips>
        <ComboboxContent className="border border-gray-400">
          <SearchableComboboxList {...messages} />
        </ComboboxContent>
      </Combobox>
    </ComboboxSearchableProvider>
  );
}

export default ComboboxSearchable;
