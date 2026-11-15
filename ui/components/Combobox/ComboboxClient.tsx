"use client";

import type { ComponentProps, ReactNode } from "react";
import { Combobox as ComboboxPrimitive } from "@/ui/shadcn/combobox";
import { useComboboxForm } from "./ComboboxFormContext";

type ComboboxClientProps = Omit<
  ComponentProps<typeof ComboboxPrimitive>,
  "children" | "onChange" | "value"
> & {
  children: ReactNode;
};

function ComboboxClient({ children, ...props }: ComboboxClientProps) {
  const {
    field: { value, onChange },
    fieldState: { error },
  } = useComboboxForm();

  return (
    <ComboboxPrimitive
      {...props}
      value={value ?? []}
      onChange={onChange}
      isInvalid={!!error}
    >
      {children}
    </ComboboxPrimitive>
  );
}

export default ComboboxClient;
