
"use client"

import { AriaButton } from "@/ui/components/Base/reactAria"
import { cn } from "cn"
import { ReactNode } from "react"
import { useGuest } from "./GuestContext"
import { themeType } from "@/ui/components/Input/theme"

const colorStyles = {
  white: ` border-gray-400 text-gray-200 `,
  black:`border-gray-800 text-black placeholder:text-gray-900`
} as const
export function GuestTrigger({ color,children }: { color: themeType ,children:ReactNode}) {
  const { error } = useGuest()
  console.log("error", error)
  return (
    <AriaButton
      aria-invalid={!!error}
      className={cn(colorStyles[color], error && "border-red-500", `
        relative flex items-center gap-3
         w-full border-b pb-2 lg:h-8.75  text-start
         overflow-visible
        focus-visible:outline-none flex-1
        focus-visible:ring-2 focus-visible:ring-ring
      truncate text-sm
      `)}
    >
      <span className="flex min-w-0 h-6.75 flex-1 flex-col justify-end gap-1 text-sm">
        {children}
      </span>
      {error && (
        <span className="absolute inset-s-0 top-full z-10 mt-1 text-xs text-red-500">
          {error}
        </span>
      )}
    </AriaButton>
  )
}
