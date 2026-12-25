"use client";

import { useEffect, useRef, useState } from "react";

type Options = {
  rootRef?: React.RefObject<Element | null>;
  rootMargin?: string;
  threshold?: number | number[];
};

export function useIntersectionObserver<T extends Element = HTMLDivElement>(
  options: Options = {},
): [React.RefObject<T | null>, boolean] {
  const targetRef = useRef<T | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(Boolean(entry?.isIntersecting));
      },
      {
        root: options.rootRef?.current ?? null,
        rootMargin: options.rootMargin,
        threshold: options.threshold,
      },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [options.rootRef, options.rootMargin, options.threshold]);

  return [targetRef, isIntersecting];
}

export default useIntersectionObserver;
