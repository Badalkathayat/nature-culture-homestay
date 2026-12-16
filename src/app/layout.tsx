import type { Metadata, Viewport } from "next";
import { Crimson_Pro, Lato, Spline_Sans_Mono } from "next/font/google";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  buildLodgingBusinessJsonLd,
  buildOrganizationAndWebsiteJsonLd,
  getSiteUrl,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-data";
import "./globals.css";

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-crimson-pro",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-lato",
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
  variable: "--font-spline-sans-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE_CONFIG.businessName} | Homestay in Madkharayat, Pithoragarh`,
    template: `%s | ${SITE_CONFIG.businessName}`,
  },
  description:
    "Experience authentic Kumaoni hospitality at Nature and Culture Homestay in Madkharayat, Pithoragarh, Uttarakhand. Discover comfortable rooms, peaceful surroundings, and warm local hospitality.",
  applicationName: SITE_CONFIG.businessName,
  authors: [{ name: SITE_CONFIG.founder.name }],
  creator: SITE_CONFIG.founder.name,
  publisher: SITE_CONFIG.businessName,
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#183D32",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  await connection();
  const globalSchema = [
    buildLodgingBusinessJsonLd(),
    ...buildOrganizationAndWebsiteJsonLd(),
  ];

  return (
    <html
      lang="en"
      className={`${crimsonPro.variable} ${lato.variable} ${splineSansMono.variable} scroll-smooth`}
    >
      <body className="bg-surface text-on-surface font-body antialiased overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded focus:bg-accent focus:text-on-accent focus:font-label focus:text-label-md"
        >
          Skip to main content
        </a>

        <JsonLd data={globalSchema} />

        <Navbar />

        <main id="main-content">{children}</main>

        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
