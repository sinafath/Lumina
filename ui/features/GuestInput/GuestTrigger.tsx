
"use client"

import {   Button as AriaButton, } from "react-aria-components"
import { cn } from "cn"
import { GuestLabel } from "./GuestLabel"
import { ReactNode } from "react"

export function GuestTrigger({ theme,children }: { theme: string ,children:ReactNode}) {
  const themeClassName = theme === "light"
    ? ` border-gray-400 text-gray-200 `
    : `border-gray-800 text-black placeholder:text-gray-900`

  return (
    <AriaButton
      className={cn(themeClassName, `
        flex   items-center gap-3
         w-full border-b pb-2 lg:h-8.75 text-start
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-ring
      truncate text-sm
      `)}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-1 text-sm">
        {children}
      </span>
    </AriaButton>
  )
}
