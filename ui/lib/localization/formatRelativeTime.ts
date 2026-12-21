import {  Locale } from "../i18n/dictionaries";

async function formatRelativeTime(date: Date, locale: Locale) {
  const elapsedSeconds = Math.floor((date.getTime() - Date.now()) / 1000);
  const formatter = new Intl.RelativeTimeFormat(locale , { numeric: "always" });
  const ranges = [
    { unit: "year" as const, seconds: 60 * 60 * 24 * 365 },
    { unit: "month" as const, seconds: 60 * 60 * 24 * 30 },
    { unit: "day" as const, seconds: 60 * 60 * 24 },
    { unit: "hour" as const, seconds: 60 * 60 },
    { unit: "minute" as const, seconds: 60 },
  ];
  for (const range of ranges) {
    if (Math.abs(elapsedSeconds) >= range.seconds) {
      return formatter.format(
        Math.trunc(elapsedSeconds / range.seconds),
        range.unit,
      );
    }
  }
  return formatter.format(elapsedSeconds, "second");
}
export { formatRelativeTime }
export default formatRelativeTime