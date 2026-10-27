
"use client"

import {
  DialogTrigger,
} from "react-aria-components"
import { themeType } from "@/ui/components/Input/theme"
import { GuestProvider } from "./GuestContext"
import { GuestTrigger } from "./GuestTrigger"
import { GuestPopover } from "./GuestPopover"
import { GuestLabel } from "./GuestLabel"

export function GuestInput({ theme = "light" }: { theme: themeType }) {
  return (
    <GuestProvider>
      <DialogTrigger>
        <GuestTrigger theme={theme}>
          <GuestLabel>
            <span className="text-base">Guests</span>
          </GuestLabel>
        </GuestTrigger>
        <GuestPopover />
      </DialogTrigger>
    </GuestProvider>
  )
}
