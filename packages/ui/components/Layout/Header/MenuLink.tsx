"use client"

import { useContext } from "react"
import Link from "next/link"
import { OverlayTriggerStateContext } from "react-aria-components/Dialog"

function MenuLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: React.ReactNode
}) {
  const state = useContext(OverlayTriggerStateContext)
  return (
    <Link href={href} className={className} onClick={() => state?.close()}>
      {children}
    </Link>
  )
}

export default MenuLink
