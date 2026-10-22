export const locales = ["en", "fa"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function stripLocale(pathname: string): string {
  const segments = pathname.split("/");
  const rest = isLocale(segments[1] ?? "")
    ? segments.slice(2)
    : segments.slice(1);
  const tail = rest.filter(Boolean).join("/");
  return tail ? `/${tail}` : "/";
}
