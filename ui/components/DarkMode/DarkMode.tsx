"use client"

import { MoonIcon, SunIcon } from "@/ui/components/Icons"
import { useTheme } from "@/ui/components/DarkMode/ThemeProvider"
export function ModeToggle() {
  const { themes, setTheme, resolvedTheme } = useTheme()
  return (
    <>
      {resolvedTheme === "light" ?
       <MoonIcon className="text-2xl" onClick={() => setTheme("dark")} /> : 
        <SunIcon className="text-2xl" onClick={() => setTheme("light")} />
      }
    </>
  )
}
