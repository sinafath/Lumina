"use client"

import { useTheme } from "next-themes"
import {
  DropdownMenuItem,
} from "@/ui/shadcn/dropdown-menu"

export function DropdownMenuItemDark() {
  const { setTheme } = useTheme()
  return (
    <DropdownMenuItem onClick={() => setTheme("dark")}>
      Dark
    </DropdownMenuItem>
  )
}

export default DropdownMenuItemDark
