"use client"
import {  ComboboxList as ComboboxListBase } from "@/ui/components/Base/combobox"
import { ReactNode } from "react"

type ComboboxListProps = {
  children: ReactNode,
  list:ReactNode
}

function ComboboxList({ children,list }: ComboboxListProps) {
  return (
    <ComboboxListBase
      renderEmptyState={() => <>{children}</>}
    >
  {list}
    </ComboboxListBase>
  )
}
export default ComboboxList