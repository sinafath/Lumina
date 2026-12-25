"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { Dictionary } from "./dictionaries";

type Props = {
  children: Dictionary["language"]["switch"];
};

export default function SwitchLink({ children }: Props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const newPath = pathname.replace(
    /^\/(en|fa)(?=\/|$)/,
    (match) => (match === "/fa" ? "/en" : "/fa")
  );
  const query = searchParams.toString();
  const href = query ? `${newPath}?${query}` : newPath;
  return (
    <Link href={href} className="text-sm w-9 font-medium text-white">
      {children}
    </Link>
  );
}
