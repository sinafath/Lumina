import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import "../globals.css";
import { cn } from "@/ui/lib/utils";
import { Header, LayoutShell } from "@/ui/components/Layout";
import { getDictionary, hasLocale } from "@/ui/lib/i18n/dictionaries";
import { ThemeProvider } from "@/ui/components/DarkMode/ThemeProvider";
import { DateProvider } from "@/ui/components/Date/DateProvider";

const googleSans = Google_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-google-sans",
});
const yekan = localFont({
  src: [
    {
      path: "../../public/Sahel.woff",
    },
  ],
  variable: "--font-yekan",
  display: "swap",
});

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dictionary = await getDictionary(lang);
  return {
    title: dictionary["metadata.title"],
    description: dictionary["metadata.description"],
  }
}

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "fa" }];
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      dir={lang === "fa" ? "rtl" : "ltr"}
      className={cn("h-full", lang === "fa" ? yekan.variable : googleSans.variable, "antialiased")}
      suppressHydrationWarning
    >

      <body>
            <DateProvider locale={lang}>
        
        <ThemeProvider>
          <LayoutShell>
            <Header />
            {children}
          </LayoutShell>
        </ThemeProvider>
            </DateProvider>
        
      </body>
    </html>
  );
}
