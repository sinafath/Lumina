"use client";

import { useContext } from "react";
import {
  ComboBoxStateContext,
  Input as InputPrimitive,
  type InputProps,
} from "react-aria-components";
import { cn } from "@/ui/lib/utils";
import { useComboboxSearchable } from "./ComboboxSearchableContext";

function ComboboxChipsInputSearchable({ className, placeholder, ...props }: InputProps) {
  const state = useContext(ComboBoxStateContext);
  const {
    controller: {
      field: { name, onBlur, ref } }
  } = useComboboxSearchable();
  const hasSelectedItems = Array.isArray(state?.value) && state.value.length > 0;
  return (
    <InputPrimitive
      {...props}
      name={name}
      ref={ref}
      onBlur={onBlur}
      data-slot="combobox-chip-input"
      className={cn("min-w-16 flex-1 outline-none", className)}
      placeholder={hasSelectedItems ? "" : placeholder}
      onKeyDown={(event) => {
        if (
          event.key === "Backspace" &&
          event.currentTarget.value === "" &&
          Array.isArray(state?.value) &&
          state.value.length > 0
        ) {
          event.preventDefault();
          state.setValue(state.value.slice(0, -1));
        }
      }}
    />
  );
}

export default ComboboxChipsInputSearchable;
