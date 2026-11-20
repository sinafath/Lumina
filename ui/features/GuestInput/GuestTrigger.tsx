
"use client"

import { AriaButton } from "@/ui/components/Base/reactAria"
import { cn } from "cn"
import { ReactNode } from "react"
import { useGuest } from "./GuestContext"

const themeStyles = {
  light: ` border-gray-400 text-gray-200 `,
  dark:`border-gray-800 text-black placeholder:text-gray-900`
}
export function GuestTrigger({ theme,children }: { theme: string ,children:ReactNode}) {
  const { error } = useGuest()
  const themeClassName = theme === "light"
    ? ` border-gray-400 text-gray-200 `
    : `border-gray-800 text-black placeholder:text-gray-900`

  return (
    <AriaButton
      aria-invalid={!!error}
      className={cn(themeClassName, error && "border-red-500", `
        relative flex items-center gap-3
         w-full border-b pb-2 lg:h-8.75 text-start
        focus-visible:outline-none flex-1
        focus-visible:ring-2 focus-visible:ring-ring
      truncate text-sm
      `)}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-1 text-sm">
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
