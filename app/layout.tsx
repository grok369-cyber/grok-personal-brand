import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GROK — Ideas into Innovation. Technology into Impact.",
  description: "The personal portfolio of Grok — exploring the intersection of technology, creativity, and entrepreneurship. Building ideas into meaningful digital experiences.",
  metadataBase: new URL("https://grok-personal-brand.vercel.app"),
  openGraph: { title: "GROK — Ideas into Innovation", description: "Technology. Creativity. Entrepreneurship.", type: "website" },
  twitter: { card: "summary_large_image", title: "GROK — Ideas into Innovation", description: "Technology. Creativity. Entrepreneurship." },
};

export const viewport: Viewport = { themeColor: "#08090d", colorScheme: "dark", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
