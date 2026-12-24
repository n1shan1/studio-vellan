import type { Metadata, Viewport } from "next";
import { Belleza, Ysabeau_Office } from "next/font/google";
import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { DESCRIPTION, MAKER, NAME, SITE_URL, TITLE } from "@/content/site";
import "./globals.css";

const display = Belleza({ variable: "--font-belleza", subsets: ["latin"], weight: "400" });
const text = Ysabeau_Office({ variable: "--font-ysabeau", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${NAME}` },
  description: DESCRIPTION,
  openGraph: { siteName: NAME, type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#e9eae3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${text.variable}`}>
      <body>
        <a href="#content" className="skip">Skip to the content</a>
        <header className="site-head wrap">
          <Link href="/" className="wordmark">{NAME}</Link>
          <SiteNav label="Main" />
        </header>
        <main id="content" tabIndex={-1}>{children}</main>
        <footer className="site-foot">
          <div className="wrap">
            <p className="foot-ask"><Link href="/enquiry">Tell us about your rooms</Link></p>
            <div className="foot-end">
              <p><strong>Concept project.</strong> {NAME} is an invented studio. Its projects were never built, and its photos were generated.</p>
              <p>Website by <a href={MAKER.href}>{MAKER.name}</a></p>
              <SiteNav label="Footer" />
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
