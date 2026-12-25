import { Button } from "@/ui/components/Base/button"
import { Popover, PopoverTrigger } from "@/ui/components/Base/popover"
import { PiIcons } from "@/ui/components/Icons"
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries"
import { verifyUserSession } from "@/database/lib/sessions/user-session"
import MenuLink from "./MenuLink"
import SignOutButton from "./SignOutButton"
import Link from "next/link"
import headerLinks from "./headerLinks"

async function HeaderMenu() {
  const {
    locale,
    dictionary: { header: { admin: adminLabel, ...header }, auth: { login: { signIn }, signUp: { createAccount } } },
  } = await getCurrentDictionary()
  const adminAppUrl = process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3001"
  const user = await verifyUserSession()
  const { email, role } = user ?? {}
  return (
    <PopoverTrigger>
      <Button
        noStyle
        aria-label={email ? header.profile : header.openMenu}
        className="flex h-9 w-9 flex-col items-center justify-center cursor-pointer gap-1.5 text-gray-200"
      >
        {email ? (
          <PiIcons.PiUserCircleThin aria-hidden className="h-9 w-9" />
        ) : (
          [1, 2, 3].map((id) => (
            <span key={id} className="h-0.5 w-6 bg-white" />
          ))
        )}
      </Button>
      <Popover
        placement="bottom end"
        className="mt-5 w-[calc(100%-3.64rem)]  md:w-40  md:mt-7 border border-gray-400 bg-gray-900 p-3"
      >
        {!email && (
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
        {headerLinks.map(({ key, href }) => (
          <Link
            key={key}
            href={href}
            className="text-gray-200 cursor-pointer flex md:hidden text-md"
          >
            {header[key]}
          </Link>
        ))}
        {role === "ADMIN" && (
          <MenuLink
            href={`${adminAppUrl}/${locale}/admin/observability`}
            className="text-primary-200 cursor-pointer text-md"
          >
            {adminLabel}
          </MenuLink>
        )}
        {
          email &&
          <SignOutButton />
        }
      </Popover>
    </PopoverTrigger>
  )
}

export default HeaderMenu
