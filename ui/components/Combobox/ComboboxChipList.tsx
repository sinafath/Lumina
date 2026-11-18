"use client"
import { ComboboxChip, ComboboxChipList as ComboboxChipListBase } from "@/ui/components/Base/combobox"

 function ComboboxChipList() {
  return (
    <ComboboxChipListBase<{ name: string }>>
      {(value) => <ComboboxChip id={value.name}>{value.name}</ComboboxChip>}
    </ComboboxChipListBase>
  )
}

export default ComboboxChipList