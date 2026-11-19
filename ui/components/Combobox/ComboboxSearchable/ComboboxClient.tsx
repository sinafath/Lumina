"use client";

import type { ComponentProps, ReactNode } from "react";
import { Combobox as ComboboxPrimitive } from "@/ui/components/Base/combobox";
import { useComboboxSearchable } from "./ComboboxSearchableContext";

type ComboboxClientProps = Omit<
  ComponentProps<typeof ComboboxPrimitive>,
  "children" | "onChange" | "value"
> & {
  children: ReactNode;
};

function ComboboxClient({ children, ...props }: ComboboxClientProps) {
  const {
    controller: {
      field: { value, onChange },
      fieldState: { error },
    },
    list,
  } = useComboboxSearchable();
  return (
    <div className="relative flex-1 w-full">
      <ComboboxPrimitive
        {...props}
        value={value ?? []}
        onChange={(nextValue) => {
          onChange(nextValue);
          list.setFilterText("");
        }}
        inputValue={list.filterText}
        onInputChange={list.setFilterText}
        isInvalid={!!error}
      >
        {children}
      </ComboboxPrimitive>
      {error?.message && (
        <p className="absolute inset-s-0 top-full z-10 mt-1 text-xs text-red-500">
          {error.message}
        </p>
      )}
    </div>
  );
}

export default ComboboxClient;
