import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Le Manuia — Community Development & Youth Empowerment",
    template: "%s | Le Manuia",
  },
  description:
    "Empowering communities through youth development, minority homeownership, and housing stability.",
  keywords: [
    "nonprofit",
    "community development",
    "youth empowerment",
    "homeownership",
    "credit building",
    "housing stability",
    "Pacific Islander",
    "minority support",
  ],
  openGraph: {
    title: "Le Manuia — Community Development & Youth Empowerment",
    description:
      "Empowering communities through youth development, minority homeownership, and housing stability.",
    url: "https://lemanuia.org",
    siteName: "Le Manuia",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
