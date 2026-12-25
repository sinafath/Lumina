"use client"

import { useRef, useState, useTransition } from "react"
import { FcGoogle } from "@/ui/components/Icons"
import { TransparentButton } from "@/ui/components/Buttons"
import { useDictionary } from "@/ui/lib/hooks/useDictionary"
import { toast } from "sonner"
import signInWithGoogleAction from "@/admin/actions/auth/google-auth"

function GoogleButton({ label }: { label: string }) {
  const [isPending, startTransition] = useTransition()
  const [failed, setFailed] = useState(false)
  const pendingRef = useRef(false)
  const {
    dictionary: {
      auth: {
        success: { google: googleSuccess },
        error: { google: googleError },
      },
    },
  } = useDictionary()

  const handleClick = () => {
    if (pendingRef.current) return
    pendingRef.current = true
    setFailed(false)
    startTransition(async () => {
      try {
        await signInWithGoogleAction()
        toast.success(googleSuccess)
      } catch {
        setFailed(true)
        toast.error(googleError)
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
        <FcGoogle className="text-2xl" />
        {label}
      </TransparentButton>
    </>
  )
}

export default GoogleButton
