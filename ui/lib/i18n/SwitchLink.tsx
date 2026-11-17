"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary } from "./dictionaries";

type Props = {
  children: Dictionary["language"]["switch"];
};

export default function SwitchLink({ children }: Props) {
  const pathname = usePathname();
  const newPath = pathname.replace(
    /^\/(en|fa)(?=\/|$)/,
    (match) => (match === "/fa" ? "/en" : "/fa")
  );
  return (
    <Link href={newPath} className="text-sm font-medium text-white">
      {children}
    </Link>
  );
}
