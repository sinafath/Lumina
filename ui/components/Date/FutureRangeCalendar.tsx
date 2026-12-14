"use client";

import { useEffect, useRef, useState } from "react";
import { getLocalTimeZone, today } from "@internationalized/date";
import { RangeCalendar } from "@/ui/components/Base/calendar";
import { useCalendar } from "./CalendarProvider";
import { toGregorian, toPersian } from "@/ui/lib/localization/toCalendar";
import { useMedia } from "@/ui/lib/hooks/useMedia";

const MAX_MONTHS = 12;
const INITIAL_MOBILE_MONTHS = 4;

function FutureRangeCalendar() {
  const { calendar } = useCalendar();
  const isMd = useMedia("md");
  const [visibleMonths, setVisibleMonths] = useState(
    isMd ? 2 : INITIAL_MOBILE_MONTHS,
  );

  const scrollRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Reset visible count when breakpoint changes.
  useEffect(() => {
    setVisibleMonths(isMd ? 2 : INITIAL_MOBILE_MONTHS);
  }, [isMd]);

  // Load more months as the user scrolls on small screens.
  useEffect(() => {
    if (isMd) return;
    const root = scrollRef.current;
    const sentinel = sentinelRef.current;
    if (!root || !sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisibleMonths((prev) =>
            prev < MAX_MONTHS ? Math.min(prev + 4, MAX_MONTHS) : prev,
          );
        }
      },
      { root, rootMargin: "120px", threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [isMd, visibleMonths]);

  const minDate = today(getLocalTimeZone());

  return (
    <div
      ref={scrollRef}
      className="max-h-[80vh] overflow-y-auto scroll-smooth md:max-h-none md:overflow-visible"
    >
      <RangeCalendar
        minValue={calendar === "persian" ? toPersian(minDate) : toGregorian(minDate)}
        numberOfMonths={visibleMonths}
      />
      {!isMd && visibleMonths < MAX_MONTHS && (
        <div ref={sentinelRef} className="h-1 w-full" />
      )}
    </div>
  );
}

export default FutureRangeCalendar;
