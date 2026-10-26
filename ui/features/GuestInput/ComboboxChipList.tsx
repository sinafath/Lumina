"use client"
import { ComboboxChip, ComboboxChipList as ComboboxChipListBase } from "@/ui/shadcn/combobox"

 function GuestChipList() {
  return (
    <ComboboxChipListBase<{ name: string }>>
      {(value) => <ComboboxChip id={value.name} showRemove={false}>{value.name}</ComboboxChip>}
    </ComboboxChipListBase>
  )
}

export default GuestChipList