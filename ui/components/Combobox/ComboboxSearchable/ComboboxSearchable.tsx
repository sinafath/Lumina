"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/ui/components/Base/skeleton";
import type { ActionType } from "./ComboboxSearchableContext";
import type { SearchableComboboxListProps } from "./SearchableComboboxList";
import type { themeType } from "../../Input/theme";

export type ComboboxSearchableProps = {
  messages: SearchableComboboxListProps;
  placeholder: string;
  name: string;
  theme?: themeType;
  action: ActionType;
};

const ComboboxSearchableContent = dynamic(
  () => import("./ComboboxSearchableContent"),
  {
    loading: () => (
      <Skeleton className="h-8.75 w-full rounded-none border-b" />
    ),
  },
);

function ComboboxSearchable(props: ComboboxSearchableProps) {
  return <ComboboxSearchableContent {...props} />;
}

export default ComboboxSearchable;
