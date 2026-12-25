"use client"
import { ComboboxChip, ComboboxChipList as ComboboxChipListBase } from "@/ui/components/Base/combobox"

 function ComboboxChipList() {
  return (
    <ComboboxChipListBase<{ value: string; label: string }>>
      {(value) => <ComboboxChip id={value.value}>{value.label}</ComboboxChip>}
    </ComboboxChipListBase>
  )
}

export default ComboboxChipList