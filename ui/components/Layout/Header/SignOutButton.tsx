"use client"

import { useTransition } from "react"
import logoutUserAction from "@/actions/auth/logout-user"
import { useDictionary } from "@/ui/lib/hooks/useDictionary"
import { Button } from "@/ui/components/Buttons"
import { PiIcons } from "@/ui/components/Icons"



function SignOutButton() {
  const [isPending, startTransition] = useTransition()
  const { dictionary: { auth: { logout } } } = useDictionary()
  return (
    <Button
      loading={isPending}
      noStyle
      icon={<PiIcons.PiSignOut className="h-5 w-5" />}
      onClick={() => startTransition(() => logoutUserAction())}
      className="text-red-400 cursor-pointer text-md text-start flex items-center gap-2"
    >
      {logout}

    </Button>
  )
}

export default SignOutButton
