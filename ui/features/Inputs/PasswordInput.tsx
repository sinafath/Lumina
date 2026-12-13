"use client"
import { useState, type ComponentProps } from "react"
import { cn } from "cn"
import { PiIcons } from "@/ui/components/Icons"
import Input from "@/ui/components/Input/Input"

type PasswordInput = Omit<ComponentProps<typeof Input>, "type"> & {
  showLabel?: string
  hideLabel?: string
}

function PasswordInput({
  className = "",
  showLabel = "Show password",
  hideLabel = "Hide password",
  ...props
}: PasswordInput) {
  const [isVisible, setIsVisible] = useState(false)
  return (
    <div className="relative w-full">
      <Input
        {...props}
        type={isVisible ? "text" : "password"}
        className={cn("pe-9", className)}
      />
      <button
        type="button"
        onClick={() => setIsVisible((value) => !value)}
        aria-label={isVisible ? hideLabel : showLabel}
        aria-pressed={isVisible}
        className="absolute inset-e-0 top-0 flex h-8 items-center cursor-pointer text-gray-200"
      >
        {isVisible ? (
          <PiIcons.PiEyeSlash aria-hidden className="h-5 w-5" />
        ) : (
          <PiIcons.PiEye aria-hidden className="h-5 w-5" />
        )}
      </button>
    </div>
  )
}

export default PasswordInput
