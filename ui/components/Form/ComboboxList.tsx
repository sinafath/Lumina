"use client"

import * as React from "react"
import { ComboboxItem, ComboboxList as BaseComboboxList } from "@/ui/shadcn/combobox"

export function ComboboxList({ items }: { items: readonly string[] }) {
  return (
    <BaseComboboxList>
      {(item: string) => (
        <ComboboxItem key={item} value={item}>
          {item}
        </ComboboxItem>
      )}
    </BaseComboboxList>
  )
}

export default ComboboxList
