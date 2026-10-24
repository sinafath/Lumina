import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/ui/shadcn/dropdown-menu"
import { MoonIcon, SunIcon } from "@/ui/components/Icons"
import { DropdownMenuItemLight } from "./DropdownMenuItemLight"
import { DropdownMenuItemDark } from "./DropdownMenuItemDark"
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries"


export async function ModeToggle() {
      const { dictionary } = await getCurrentDictionary();
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex items-center justify-center" >
        <SunIcon  className="scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
        <MoonIcon className="absolute  scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
        <span className="sr-only">{dictionary["theme.toggle"]}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItemLight>{dictionary["theme.light"]}</DropdownMenuItemLight>
        <DropdownMenuItemDark>{dictionary["theme.dark"]}</DropdownMenuItemDark>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
