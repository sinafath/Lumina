"use client";

import { cn } from "cn"
import type { ReactNode } from "react"
import { useToggle } from "./ToggleContext"

type ToggleFormButtonProps =
    {
        className?: string
        children: ReactNode
    }

function ToggleFormButton({ className, children }: ToggleFormButtonProps) {
    const { isOpen, setIsOpen } = useToggle()

    return <button
        onClick={() => setIsOpen((open) => !open)}
        className={cn(isOpen ? "hidden" : "flex",
            `md:hidden cursor-pointer justify-between
                 p-3 items-center border w-full 
                  border-t-0 text-lg border-gray-400 bg-gray-900
                  text-gray-200 `, className)}
    >{children}
    </button>
}

export default ToggleFormButton