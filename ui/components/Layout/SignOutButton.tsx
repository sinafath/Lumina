"use client"

import { useTransition } from "react"
import { Button } from "@/ui/components/Base/button"
import logoutUserAction from "@/actions/auth/logout-user"
import { useDictionary } from "@/ui/lib/hooks/useDictionary"



function SignOutButton() {
  const [isPending, startTransition] = useTransition()
  const { dictionary: { auth: { logout } } } = useDictionary()
  return (
    <Button
      noStyle
      isDisabled={isPending}
      onPress={() => startTransition(() => logoutUserAction())}
      className="text-gray-200 cursor-pointer text-lg text-start"
    >
      {logout}
    </Button>
  )
}

export default SignOutButton
