"use client";

import {
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
} from "@/ui/components/Base/combobox";
import { useComboboxSearchable } from "./ComboboxSearchableContext";
import ArrowButton from "../../Buttons";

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
  const { list } = useComboboxSearchable();

  const hasError = Boolean(list.error);
  const isLoading =
    list.loadingState === "loading" ||
    list.loadingState === "filtering";

  return (
    <ComboboxList
      renderEmptyState={() => (
        <ComboboxEmpty>
          {isLoading ? (
            searching
          ) : hasError ? (
            <div className="flex flex-col gap-2">
              <span>{searchError}</span>
              <ArrowButton
                size="xs"
                onClick={() => list.reload()}
              >
                {retryLabel}
              </ArrowButton>
            </div>
          ) : (
            noItemsFound
          )}
        </ComboboxEmpty>
      )}
    >
      {list.items.map((item) => (
        <ComboboxItem
          key={item.name}
          id={item.name}
          textValue={item.name}
        >
          {item.name}
        </ComboboxItem>
      ))}
    </ComboboxList>
  );
}
export type { SearchableComboboxListProps }

export default SearchableComboboxList