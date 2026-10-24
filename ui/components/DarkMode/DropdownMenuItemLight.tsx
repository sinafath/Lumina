"use client"

import { useTheme } from "next-themes"
import {
  DropdownMenuItem,
} from "@/ui/shadcn/dropdown-menu"

export function DropdownMenuItemLight() {
  const { setTheme } = useTheme()
  return (
    <DropdownMenuItem onClick={() => setTheme("light")}>
      Light
    </DropdownMenuItem>
  )
}

export default DropdownMenuItemLight
