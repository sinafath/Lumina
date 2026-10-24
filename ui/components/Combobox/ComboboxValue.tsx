"use client"

import * as React from "react"
import { ComboboxChip, ComboboxChipsInput, ComboboxValue as BaseComboboxValue } from "@/ui/shadcn/combobox"

type ComboboxValueProps = { placeholder?: string }

export function ComboboxValue({ placeholder }: ComboboxValueProps) {
  return (
    <BaseComboboxValue>
      {(values: string[]) => (
        <React.Fragment>
          {values.map((value: string) => (
            <ComboboxChip key={value}>{value}</ComboboxChip>
          ))}
          <ComboboxChipsInput placeholder={values.length ? undefined : placeholder} className={`placeholder:text-gray-200`} />
        </React.Fragment>
      )}
    </BaseComboboxValue>
  )
}

export default ComboboxValue
