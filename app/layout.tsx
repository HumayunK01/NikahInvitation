import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat, Noto_Nastaliq_Urdu } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { invitationConfig } from "@/lib/invitation-config";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const arabicFont = localFont({
  src: "../public/fonts/arabic.ttf",
  variable: "--font-arabic",
  display: "swap",
});

const orangeAvenue = localFont({
  src: "../public/fonts/OrangeAvenueRegular.otf",
  variable: "--font-orange-avenue",
  display: "swap",
});

const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-urdu",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://iqraasharnikah.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Iqra & Ashar Nikah Invitation",
  description: "You're invited to celebrate with us on November 09, 2026 • Mumbra, Maharashtra",
  icons: {
    icon: [
      { url: "/assets/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/assets/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/favicon.png", type: "image/png" },
    ],
    apple: [
      { url: "/assets/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Iqra & Ashar Nikah Invitation",
    description: "You're invited to celebrate with us on November 09, 2026 • Mumbra, Maharashtra",
    url: siteUrl,
    siteName: "Iqra & Ashar Nikah Invitation",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Iqra & Ashar Nikah Invitation",
      },
      {
        url: "/assets/og-square.jpg",
        width: 800,
        height: 800,
        type: "image/jpeg",
        alt: "Iqra & Ashar Nikah Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Iqra & Ashar Nikah Invitation",
    description: "You're invited to celebrate with us on November 09, 2026 • Mumbra, Maharashtra",
    images: ["/assets/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#26201e",
  colorScheme: "light",
};

import InspectProtection from "@/components/ui/InspectProtection";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${montserrat.variable} ${arabicFont.variable} ${orangeAvenue.variable} ${notoNastaliqUrdu.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-[100dvh] h-[100dvh] overflow-hidden antialiased bg-[#1a1615] text-[#342621]"
      >
        <InspectProtection />
        {children}
      </body>
    </html>
  );
}
