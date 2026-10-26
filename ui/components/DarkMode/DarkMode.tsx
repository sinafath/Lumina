"use client"

import { MoonIcon, SunIcon } from "@/ui/components/Icons"
import { useTheme } from "next-themes"

export function ModeToggle() {
  const { themes, setTheme, resolvedTheme } = useTheme()
  return (
    <>
      {resolvedTheme === "light" ?
       <MoonIcon className="text-2xl cursor-pointer" onClick={() => setTheme("dark")} /> : 
        <SunIcon className="text-2xl cursor-pointer" onClick={() => setTheme("light")} />
      }
    </>
  )
}
