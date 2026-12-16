"use client"

import { useRef, useState, useTransition } from "react"
import { GoogleIcon } from "@/ui/components/Icons"
import { TransparentButton } from "."
import signInWithGoogleAction from "@/actions/auth/google-auth"

function GoogleButton({ label }: { label: string }) {
  const [isPending, startTransition] = useTransition()
  const [failed, setFailed] = useState(false)
  const pendingRef = useRef(false)

  const handleClick = () => {
    if (pendingRef.current) return
    pendingRef.current = true
    setFailed(false)
    startTransition(async () => {
      try {
        await signInWithGoogleAction()
      } catch {
        setFailed(true)
      } finally {
        pendingRef.current = false
      }
    })
  }

  return (
    <>
      <TransparentButton
        className="gap-2"
        disabled={isPending}
        onClick={handleClick}
      >
        <GoogleIcon className="text-2xl" />
        {label}
      </TransparentButton>
      {failed && <span>Sign in failed</span>}
    </>
  )
}

export default GoogleButton
