import type { Metadata } from "next";
import { Italiana, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "./Components/layout/Header";
import { Suspense } from "react";
import Footer from "./Components/layout/Footer";

// Next/font downloads the fonts at the build time.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const italiana = Italiana({
  variable: "--font-italiana",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  // Pages have their own title.
  title: { default: "Holidaze", template: "%s | Holidaze" },
  description: "Find and book unique venues for your next holiday.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${playfairDisplay.variable} ${italiana.variable} h-full scroll-smooth antialiased`}
    >
      {/* flex column with min-h-full: pages use flex-1, so the footer stays at the bottom on short pages */}
      <body className="bg-background flex min-h-full flex-col">
        {/* Header reads the login cookie so it loads inside Suspense.
    The fallback has the same height, so the page doesn't jump when it appears */}
        <Suspense fallback={<div className="h-18" />}>
          <Header />
        </Suspense>
        <hr className="border-border-control" />
        {children}
        <Footer />
      </body>
    </html>
  );
}
