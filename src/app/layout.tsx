import type { Metadata, Viewport } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import clsx from "clsx";
import JsonLd from "@/components/Foundations/Seo/JsonLd";
import LayoutContact from "@/components/LayoutContact";
import LayoutFooter from "@/components/LayoutFooter";
import Navigation from "@/components/Navigation";
import { SITE_URL } from "@/lib/metadata";
import { schoolJsonLd } from "@/lib/schoolJsonLd";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-playfair-display",
});

const montserrat = Montserrat({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  // Saved to the home screen, the site opens as an app (manifest.ts) named "Salsera Cubana".
  appleWebApp: {
    capable: true,
    title: "Salsera Cubana",
    statusBarStyle: "black",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl-BE" className={clsx(playfairDisplay.variable, montserrat.variable)}>
      <body
        className="font-sans flex flex-col min-h-svh bg-background text-foreground"
        suppressHydrationWarning
      >
        <JsonLd data={schoolJsonLd()} />
        <Navigation />
        {children}
        <LayoutContact />
        <LayoutFooter />
      </body>
    </html>
  );
}
