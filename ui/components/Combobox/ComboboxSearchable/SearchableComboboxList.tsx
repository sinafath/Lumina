"use client";

import {
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
} from "@/ui/components/Base/combobox";
import { useComboboxSearchable } from "./ComboboxSearchableContext";
import  { Button } from "../../Buttons";

type SearchableComboboxListProps = {
  noItemsFound: string;
  searchError: string;
  searching: string;
  retryLabel: string;
};

function SearchableComboboxList({
  noItemsFound,
  searchError,
  searching,
  retryLabel,
}: SearchableComboboxListProps) {
  const {
    controller: {
      field: { value },
    },
    list,
  } = useComboboxSearchable();

  const hasError = Boolean(list.error);
  const isLoading =
    list.loadingState === "loading" ||
    list.loadingState === "filtering";
  const items = [...list.items];
  const availableValues = new Set(items.map((item) => item.value));
  const selectedValues = Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];

  for (const selectedValue of selectedValues) {
    if (!availableValues.has(selectedValue)) {
      const label =
        selectedValue.charAt(0).toUpperCase() + selectedValue.slice(1);
      items.push({ value: selectedValue, label });
      availableValues.add(selectedValue);
    }
  }

  return (
    <ComboboxList
      renderEmptyState={() => (
        <ComboboxEmpty>
          {isLoading ? (
            searching
          ) : hasError ? (
            <div className="flex flex-col gap-2">
              <span className="text-red-200">{searchError}</span>
              <Button
              hasArrowIcon
                size="xs"
                className="mx-auto"
                onClick={() => list.reload()}
              >
                {retryLabel}
              </Button>
            </div>
          ) : (
            noItemsFound
          )}
        </ComboboxEmpty>
      )}
    >
      {items.map((item) => (
        <ComboboxItem
          key={item.value}
          id={item.value}
          value={item}
          textValue={item.label}
        >
          {item.label}
          
        </ComboboxItem>
      ))}
    </ComboboxList>
  );
}
export type { SearchableComboboxListProps }

export default SearchableComboboxList