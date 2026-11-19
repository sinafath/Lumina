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
      {list.items.map((item) => (
        <ComboboxItem
          key={item.name}
          id={item.name}
          value={item}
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