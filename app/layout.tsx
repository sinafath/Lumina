import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import "./globals.css";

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
      className={`${googleSans.variable}  h-full antialiased  `}
    >
      <body className="flex flex-col ">
        <div className="flex min-h-screen w-full flex-col bg-[#1A1A1A]
            items-start gap-5 xl:gap-6 xl:py-[50px] xl:px-[90px] overflow-x-hidden px-4 py-6">
          {children}
        </div>
      </body>
    </html>
  );
}
