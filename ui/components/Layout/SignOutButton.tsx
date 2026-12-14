"use client"

import { useTransition } from "react"
import logoutUserAction from "@/actions/auth/logout-user"
import { useDictionary } from "@/ui/lib/hooks/useDictionary"
import { Button } from "../Buttons"



function SignOutButton() {
  const [isPending, startTransition] = useTransition()
  const { dictionary: { auth: { logout } } } = useDictionary()
  return (
    <Button
      loading={isPending}
      noStyle
      onClick={() => startTransition(() => logoutUserAction())}
      className="text-red-400 cursor-pointer text-md text-start"
    >
      {logout}

    </Button>
  )
}

export default SignOutButton
