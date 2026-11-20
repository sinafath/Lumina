"use client";

import { useContext, useEffect, useRef } from "react";
import {
  ComboBoxStateContext,
} from "react-aria-components/ComboBox";
import {
  type InputProps,
    Input as InputPrimitive,
} from "react-aria-components/Input";
import { cn } from "@/ui/lib/utils";
import { useComboboxSearchable } from "./ComboboxSearchableContext";

function selectionsEqual(previous: unknown, current: unknown) {
  if (Array.isArray(previous) && Array.isArray(current)) {
    return (
      previous.length === current.length &&
      previous.every((value, index) => value === current[index])
    );
  }

  return previous === current;
}

function ComboboxChipsInputSearchable({ className, placeholder, ...props }: InputProps) {
  const state = useContext(ComboBoxStateContext);
  const {
    controller: {
      field: { name, onBlur, ref, value },
    },
  } = useComboboxSearchable();
  const previousValue = useRef(value);

  useEffect(() => {
    if (selectionsEqual(previousValue.current, value)) return;

    previousValue.current = value;
    state?.close();
  }, [state, value]);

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
