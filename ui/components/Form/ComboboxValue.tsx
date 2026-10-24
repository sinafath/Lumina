"use client"

import * as React from "react"
import { ComboboxChip, ComboboxChipsInput, ComboboxValue as BaseComboboxValue } from "@/ui/shadcn/combobox"

export function ComboboxValue({ placeholder }: { placeholder: string }) {
  return (
    <BaseComboboxValue placeholder={placeholder}>
      {(values: string[]) => (
        <React.Fragment>
          {values.map((value: string) => (
            <ComboboxChip key={value}>{value}</ComboboxChip>
          ))}
          <ComboboxChipsInput />
        </React.Fragment>
      )}
    </BaseComboboxValue>
  )
}

export default ComboboxValue
