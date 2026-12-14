const locales = ["en", "fa"] as const;

type Locale = (typeof locales)[number];

const defaultLocale: Locale = "en";

function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

function stripLocale(pathname: string): string {
  const segments = pathname.split("/");
  const rest = isLocale(segments[1] ?? "")
    ? segments.slice(2)
    : segments.slice(1);
  const tail = rest.filter(Boolean).join("/");
  return tail ? `/${tail}` : "/";
}

export type { Locale };
export { locales, defaultLocale, stripLocale, isLocale };
