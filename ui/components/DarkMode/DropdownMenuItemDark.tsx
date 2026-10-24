"use client"
import * as React from "react"

import { useTheme } from "next-themes"
import {
  DropdownMenuItem,
} from "@/ui/shadcn/dropdown-menu"

export function DropdownMenuItemDark({ children }: { children: React.ReactNode }) {
  const { setTheme } = useTheme()
  return (
    <DropdownMenuItem onClick={() => setTheme("dark")}>
      {children}
    </DropdownMenuItem>
  )
}

export default DropdownMenuItemDark
