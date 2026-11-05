import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import "../globals.css";
import { cn } from "@/ui/lib/utils";
import { Footer, Header, HostForm, Links } from "@/ui/components/Layout";
import { getDictionary, hasLocale } from "@/ui/lib/i18n/dictionaries";
import { ThemeProvider } from "@/ui/components/DarkMode/ThemeProvider";
import { DateProvider } from "@/ui/components/Date/DateProvider";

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
      className={cn("h-full", lang === "fa" ? sahel.variable : googleSans.variable, "antialiased")}
      suppressHydrationWarning
    >

      <body className="flex w-full layout flex-col items-start bg-black px-4 py-6 xl:px-22.5 xl:py-12.5">
        <DateProvider locale={lang}>
          <ThemeProvider>
              <Header />
              {children}
              <Footer>
                <HostForm />
                <Links />
              </Footer>
          </ThemeProvider>
        </DateProvider>

      </body>
    </html>
  );
}
