import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/ui/lib/utils";
import {  Header, LayoutShell } from "@/ui/components/Layout";
const googleSans = Google_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-google-sans",
});


export const metadata: Metadata = {
  title: "Lumina | Extraordinary Moments",
  description: "Experiences crafted for those who seek more.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", googleSans.variable, "antialiased")}
    >
      <body>
          <LayoutShell>
            <Header />
            {children}
          </LayoutShell>
      </body>
    </html>
  );
}
