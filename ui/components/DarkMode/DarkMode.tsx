import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/ui/shadcn/dropdown-menu"
import { MoonIcon, SunIcon } from "@/ui/components/Icons"
import { DropdownMenuItemLight } from "./DropdownMenuItemLight"
import { DropdownMenuItemDark } from "./DropdownMenuItemDark"

export function ModeToggle() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex items-center justify-center" >
        <SunIcon  className="scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
        <MoonIcon className="absolute  scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
        <span className="sr-only">Toggle theme</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItemLight>Light</DropdownMenuItemLight>
        <DropdownMenuItemDark>Dark</DropdownMenuItemDark>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
