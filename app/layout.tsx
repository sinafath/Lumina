import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import "./globals.css";
import { Layout } from "./layout/Layout";
import { Header } from "./layout/Header";
import { Footer } from "./PageComponents/Home/LuminaSections";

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
          <Header />
          {children}
          <Footer />
        </Layout>
      </body>
    </html>
  );
}
