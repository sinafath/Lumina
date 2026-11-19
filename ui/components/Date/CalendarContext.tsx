"use client";

import type { Locale } from "@/ui/lib/i18n/types";
import type SetState from "@/ui/lib/type";
import { createContext, useContext, type ReactNode } from "react";

type Calendar = "persian" | "gregory";

interface DateContextValue {
  calendar: Calendar;
  locale: Locale;
  setCalendar: SetState<Calendar>;
}

type CalendarProviderProps = {
  children: ReactNode;
  locale: Locale;
};

const CalendarContext = createContext<DateContextValue | undefined>(undefined);

function useCalendar() {
  const context = useContext(CalendarContext);
  if (context === undefined) {
    throw new Error("useCalendar must be used within a CalendarProvider");
  }
  return context;
}

export {
  CalendarContext,
  useCalendar,
  type CalendarProviderProps,
};
