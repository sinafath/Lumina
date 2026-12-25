"use client"

import { useTransition } from "react"
import logoutUserAction from "@/web/actions/auth/logout-user"
import { useDictionary } from "@/ui/lib/hooks/useDictionary"
import { Button } from "@/ui/components/Buttons"
import { PiIcons } from "@/ui/components/Icons"
import { toast } from "sonner"

function SignOutButton() {
  const [isPending, startTransition] = useTransition()
  const { dictionary: { auth: { logout }, common: { tooManyAttempts },
    auth: { error: {
      unexpected,
    } } } } = useDictionary()
  return (
    <Button
      loading={isPending}
      noStyle
      icon={<PiIcons.PiSignOut className="h-5 w-5" />}
      onClick={() => startTransition(async () => {
        const result = await logoutUserAction()
        if (!(result.success)) {
          if (result.code === "RATE_LIMITED") {
            toast.error(tooManyAttempts)
          }
          if (result.code === "UNEXPECTED") {
            toast.error(unexpected)
          }
          return
        }
        if (result?.message) toast.success(result.message)
      })}
      className="text-red-400 cursor-pointer text-md text-start flex items-center gap-2"
    >
      {logout}

    </Button>
  )
}

export default SignOutButton
