import { Button } from "@/ui/components/Base/button"
import { Popover, PopoverTrigger } from "@/ui/components/Base/popover"
import { PiIcons } from "@/ui/components/Icons"
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries"
import { verifySession } from "@/database/lib/session"
import MenuLink from "./MenuLink"
import SignOutButton from "./SignOutButton"

async function HeaderMenu() {
  const {
    dictionary: { header, auth: { login: { signIn }, signUp: { createAccount } } },
  } = await getCurrentDictionary()
  const session = await verifySession()
  return (
    <PopoverTrigger>
      <Button
        noStyle
        aria-label={!!session ? header.profile : header.openMenu}
        className="flex h-8 w-8 flex-col items-center justify-center cursor-pointer gap-1.5 text-gray-200"
      >
        {!!session ? (
          <PiIcons.PiUserCircle aria-hidden className="h-8 w-8" />
        ) : (
          [1, 2, 3].map((id) => (
            <span key={id} className="h-0.5 w-6 bg-white" />
          ))
        )}
      </Button>
      <Popover
        placement="bottom end"
        className="mt-5 w-[calc(100%-3.64rem)]  md:w-48  md:mt-7 border border-gray-400 bg-gray-900 p-3"
      >
        {!!session ? (
          <SignOutButton />
        ) : (
          <>
            <MenuLink
              href={`/login`}
              className="text-gray-200 cursor-pointer text-md"
            >
              {signIn}
            </MenuLink>
            <MenuLink
              href={`/sign-up`}
              className="text-gray-200 cursor-pointer text-md"
            >
              {createAccount}
            </MenuLink>
          </>
        )}
      </Popover>
    </PopoverTrigger>
  )
}

export default HeaderMenu
