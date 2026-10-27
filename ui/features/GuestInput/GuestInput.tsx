"use client"

import {
  DialogTrigger,
} from "react-aria-components"
import { themeType } from "@/ui/components/Input/theme"
import { GuestProvider } from "./GuestContext"
import { GuestTrigger } from "./GuestTrigger"
import { GuestPopover } from "./GuestPopover"
import { GuestLabel } from "./GuestLabel"
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries"

export default async function GuestInput({ theme = "light" }: { theme: themeType }) {
  const { dictionary } = await getCurrentDictionary()
  return (
    <GuestProvider>
      <DialogTrigger>
        <GuestTrigger theme={theme}>
          <GuestLabel label={{
            adult: dictionary["guest.adult"],
            adults: dictionary["guest.adults"],
            child: dictionary["guest.child"],
            children: dictionary["guest.children"],
          }}>
            <span className="text-base">{dictionary["common.guests"]}</span>
          </GuestLabel>
        </GuestTrigger>
        <GuestPopover />
      </DialogTrigger>
    </GuestProvider>
  )
}