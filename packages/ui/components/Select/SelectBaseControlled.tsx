"use client";

import { createContext, useContext, type ReactNode } from "react";
import { Select as SelectBase } from "@/ui/components/Base/select";
import { useControllerForm } from "../Form/FormAppContext";

type SelectFieldContextValue = {
  error: { message?: string } | undefined;
};

export const SelectFieldContext = createContext<SelectFieldContextValue | null>(null);

export function useSelectField() {
  return useContext(SelectFieldContext);
}

type Props = {
  name: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  isDisabled?: boolean;
  children: ReactNode;
};

export default function SelectBaseControlled({
  name,
  placeholder,
  className,
  disabled,
  isDisabled,
  children,
}: Props) {
  const {
    field,
    fieldState: { error },
  } = useControllerForm(name);

  return (
    <SelectFieldContext.Provider value={{ error }}>
      <SelectBase
        name={field.name}
        placeholder={placeholder}
        selectedKey={
          field.value == null || field.value === "" || field.value === "none"
            ? null
            : String(field.value)
        }
        onSelectionChange={(key) => field.onChange(String(key))}
        onBlur={field.onBlur}
        isDisabled={disabled || isDisabled}
        aria-invalid={!!error}
        className={className}
      >
        {children}
      </SelectBase>
    </SelectFieldContext.Provider>
  );
}