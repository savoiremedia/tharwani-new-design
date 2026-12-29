import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import SmoothScroll from "@/components/SmoothScroll";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tharwani Infrastructures - Builders & Developers in Kalyan, Badlapur, Titwala",
  description:
    "28+ years of trusted real estate development - 15 projects, 8000+ happy families. Explore residential and commercial projects in Kalyan, Badlapur, Titwala and the MMR.",
};

// Footer needs the current year; under cacheComponents a raw `new Date()`
// cannot be read during static prerender -"use cache" pins it per build.
async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const year = await getCopyrightYear();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <link rel="icon" href="/favicon.png" />
      <body className="min-h-full flex flex-col">
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer year={year} />
          <FloatingCTA />
          <SmoothScroll />
        </MotionProvider>
      </body>
    </html>
  );
}
