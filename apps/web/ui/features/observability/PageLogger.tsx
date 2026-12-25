
"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { trackPageView } from
  "@/web/actions/observability/track-page-view";

export default function PageLogger() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || previousPath.current === pathname) {
      return;
    }
    previousPath.current = pathname;

    void trackPageView({ pathname }).catch(() => {
      // Analytics failures must not break navigation.
    });
  }, [pathname]);

  return null;
}
