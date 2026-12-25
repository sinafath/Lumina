import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales } from "@/shared/i18n/locales";
import { getDictionary, hasLocale } from "@/shared/i18n/dictionaries";
import { DictionaryProvider } from "@/ui/lib/hooks/useDictionary";

import { Google_Sans } from "next/font/google";
import localFont from "next/font/local";
import { cn } from "cn";
import "./globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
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
export default async function AdminRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {

  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang);
  return (
    <html lang={lang} 
      dir={lang === "fa" ? "rtl" : "ltr"}
      className={cn("h-full", lang === "fa" ? sahel.variable : googleSans.variable, "antialiased")}>
      <body className="min-h-screen bg-black p-4 text-white antialiased">
        <DictionaryProvider value={{ locale: lang, dictionary }}>

          {children}
        </DictionaryProvider>

      </body>
    </html>
  );
}