import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/ui/lib/utils";
import Header from "@/web/ui/Layout/Header/Header";
import { getDictionary, hasLocale } from "@/shared/i18n/dictionaries";
import { ThemeProvider } from "@/ui/components/DarkMode/ThemeProvider";
import CalendarProvider from "@/ui/components/Date/CalendarProvider";
import { locales } from "@/shared/i18n/locales";
import { Toaster } from "@/ui/components/Base/sonner";
import { DictionaryProvider } from "@/ui/lib/hooks/useDictionary";
import PageLogger from "@/web/ui/features/observability/PageLogger";

const googleSans = Google_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-google-sans",
});

const sahel = localFont({
  src: [
    {
      path: "../../public/Sahel.woff",
    },
  ],
  variable: "--font-sahel",
  display: "swap",
});

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { metadata } = await getDictionary(lang);
  return {
    title: metadata.title,
    description: metadata.description,
  };
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang);
  return (
    <html
      lang={lang}
      dir={lang === "fa" ? "rtl" : "ltr"}
      className={cn("h-full", lang === "fa" ? sahel.variable : googleSans.variable, "antialiased",
        "has-[.auth-layout]:sm:h-full")}
      suppressHydrationWarning
    >

      <body className="flex w-full flex-col items-start bg-black px-4 py-6 xl:px-22.5 xl:py-12.5 has-[.auth-layout]:sm:h-full">

        <PageLogger />
        <DictionaryProvider value={{ locale: lang, dictionary }}>
          <CalendarProvider locale={lang}>
            <ThemeProvider>
              <Toaster />
              <Header />
              {children}
            </ThemeProvider>
          </CalendarProvider>
        </DictionaryProvider>

      </body>
    </html>
  );
}
