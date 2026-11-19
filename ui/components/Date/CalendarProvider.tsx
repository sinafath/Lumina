"use client";

import dynamic from "next/dynamic";
import {
  useCalendar,
  type CalendarProviderProps,
} from "./CalendarContext";

const CalendarProviderContent = dynamic(
  () => import("./CalendarProviderContent"),
);

function CalendarProvider(props: CalendarProviderProps) {
  return <CalendarProviderContent {...props} />;
}

export { CalendarProvider, useCalendar, type CalendarProviderProps };
