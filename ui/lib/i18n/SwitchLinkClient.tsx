"use client";

import { usePathname, useRouter } from "next/navigation";
import type { Dictionary } from "./dictionaries";

const style = "text-sm font-medium text-white";

type SwitchLinkProps = {
  children: Dictionary["language"]["switch"];
};

function SwitchLinkClient({ children }: SwitchLinkProps) {
  const pathname = usePathname() || "/en";
  const router = useRouter();

  const newPath = pathname.replace(
    /^\/(en|fa)(?=\/|$)/,
    (match) => (match === "/fa" ? "/en" : "/fa")
  );

  function switchLanguage() {
    const currentUrl = new URL(window.location.href);

    router.push(newPath + currentUrl.search + currentUrl.hash);
  }

  return (
    <button onClick={switchLanguage} className={style}>
      {children}
    </button>
  );
}

export default SwitchLinkClient;
