import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Eugine Onyango — AI Engineer · Developer · Polymath",
  description:
    "The portfolio of Eugine Onyango Odhiambo — AI engineer, full-stack developer, IT specialist and data analyst building intelligent systems from Nairobi, Kenya.",
  keywords: [
    "Eugine Onyango",
    "AI Engineer",
    "Machine Learning",
    "Full-Stack Developer",
    "Nairobi",
    "Kenya",
    "Chuka University",
    "Aegis",
    "Portfolio",
  ],
  authors: [{ name: "Eugine Onyango Odhiambo" }],
  openGraph: {
    title: "Eugine Onyango — AI Engineer · Developer · Polymath",
    description:
      "Building intelligent systems, web products and IT infrastructure from Nairobi, Kenya.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eugine Onyango — AI Engineer · Developer · Polymath",
    description:
      "Building intelligent systems, web products and IT infrastructure from Nairobi, Kenya.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable} antialiased bg-canvas text-espresso selection:bg-terracotta selection:text-canvas`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
