import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales } from "@/ui/lib/i18n/locales";
import { hasLocale } from "@/ui/lib/i18n/dictionaries";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function AdminRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} dir={lang === "fa" ? "rtl" : "ltr"}>
      <body className="min-h-screen bg-black p-4 text-white antialiased">
        {children}
      </body>
    </html>
  );
}