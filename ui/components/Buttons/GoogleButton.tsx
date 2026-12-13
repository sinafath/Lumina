"use client"

import { useTransition } from "react"
import { GoogleIcon } from "@/ui/components/Icons"
import { TransparentButton } from "."
import signInWithGoogleAction from "@/actions/auth/google-auth"

function GoogleButton({ label }: { label: string }) {
  const [isPending, startTransition] = useTransition()

  return (
    <TransparentButton
      className="gap-2"
      disabled={isPending}
      onClick={() => startTransition(() => signInWithGoogleAction())}
    >
      <GoogleIcon className="text-2xl" />
      {label}
    </TransparentButton>
  )
}

export default GoogleButton
