import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://studiovellan.example.com"),
  title: {
    default: "Studio Vellan — Interior Architecture & Material Direction",
    template: "%s | Studio Vellan",
  },
  description:
    "Concept interior architecture and spatial design studio. Calm, material-led residences and hospitality spaces shaped around daylight and daily ritual.",
  openGraph: {
    title: "Studio Vellan — Interior Architecture & Material Direction",
    description:
      "Calm, material-led residences and hospitality spaces shaped around daylight and daily ritual.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Vellan — Interior Architecture & Material Direction",
    description:
      "Calm, material-led residences and hospitality spaces shaped around daylight and daily ritual.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-limewash text-ink selection:bg-clay/30 selection:text-ink">
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
