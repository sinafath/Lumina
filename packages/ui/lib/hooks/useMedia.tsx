"use client";

import { useEffect, useState } from "react";

const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

type Breakpoint = keyof typeof breakpoints;
type Direction = "up" | "down";

function toQuery(input: string | Breakpoint, direction: Direction = "up"): string {
  const maxMatch = /^max-(.+)$/.exec(input);
  const minMatch = /^min-(.+)$/.exec(input);
  const name = (maxMatch?.[1] ?? minMatch?.[1] ?? input) as Breakpoint;

  if (name in breakpoints) {
    const px = breakpoints[name];
    const isDown = direction === "down" || Boolean(maxMatch);
    return isDown
      ? `(max-width: ${px - 1}px)`
      : `(min-width: ${px}px)`;
  }

  return input;
}

export function useMedia(
  query: string | Breakpoint,
  direction: Direction = "up",
): boolean {
  const mediaQuery = toQuery(query, direction);

  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(mediaQuery);
    const handler = () => setMatches(mql.matches);
    handler();
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [mediaQuery]);

  return matches;
}

export default useMedia;
