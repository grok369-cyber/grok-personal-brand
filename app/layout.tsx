import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Grok-ore — Super Intelligence",
  description: "More than tech. It’s intelligence. Exploring technology, creativity and entrepreneurship through ideas, experiments and digital products.",
  metadataBase: new URL("https://grok-personal-brand.vercel.app"),
  openGraph: {
    title: "Grok-ore — Super Intelligence",
    description: "More than tech. It’s intelligence.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Grok-ore — Super Intelligence",
    description: "More than tech. It’s intelligence.",
  },
};

export const viewport: Viewport = {
  themeColor: "#070711",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ScrollReveal />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteNav />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
