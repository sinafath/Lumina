"use client";

import { useState } from "react";
import { I18nProvider } from "react-aria-components/I18nProvider";
import { CalendarContext, useCalendar, type CalendarProviderProps } from "./CalendarContext";

const locales = { fa: "fa-IR", en: "en-US" };

function CalendarProvider({
  children,
  locale,
}: CalendarProviderProps) {
  const [calendar, setCalendar] = useState<"persian" | "gregory">(
    locale === "en" ? "gregory" : "persian",
  );
  const localeWithCalendar = new Intl.Locale(locales[locale], {
    calendar,
    script: locale === "en" ? "Latn" : "Arab",
  }).toString();

  return (
    <I18nProvider locale={localeWithCalendar}>
      <CalendarContext.Provider value={{ locale, calendar, setCalendar }}>
        {children}
      </CalendarContext.Provider>
    </I18nProvider>
  );
}
export {useCalendar}
export default CalendarProvider;
