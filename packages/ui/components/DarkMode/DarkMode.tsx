"use client"

import { PiMoonThin, PiSunThin } from "@/ui/components/Icons"
import { useTheme } from "next-themes"

export function ModeToggle() {
  const { themes, setTheme, resolvedTheme } = useTheme()
  return (
    <>
      {resolvedTheme === "light" ?
       <PiMoonThin className="text-2xl cursor-pointer" onClick={() => setTheme("dark")} /> : 
        <PiSunThin className="text-2xl cursor-pointer" onClick={() => setTheme("light")} />
      }
    </>
  )
}
