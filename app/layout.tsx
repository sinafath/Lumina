import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import "./globals.css";
import { Layout } from "./layout/Layout";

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
        <Layout>
          {children}
        </Layout>
      </body>
    </html>
  );
}
