  "use client";

  import type { ComponentProps, ReactNode } from "react";
  import { Combobox as ComboboxPrimitive } from "@/ui/components/Base/combobox";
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
      <div className="relative flex-1 w-full">
        <ComboboxPrimitive
          {...props}
          value={value ?? []}
          onChange={onChange}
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
