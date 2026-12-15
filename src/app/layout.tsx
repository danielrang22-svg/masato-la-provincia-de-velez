import type { Metadata, Viewport } from "next";
import { Fraunces, Lato, Source_Code_Pro } from "next/font/google";
import type { ReactNode } from "react";
import { SITE, SITE_URL } from "@/data/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-fraunces",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-source-code-pro",
  display: "swap",
});

const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "Masato La Provincia de Vélez — masato de arroz artesanal",
};

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { absolute: SITE.title },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "masato de arroz",
    "masato La Provincia de Vélez",
    "masato artesanal",
    "Arroz Solo",
    "Arroz con Piña",
    "mantecadas por encargo",
    "bebida artesanal colombiana",
    "pedir masato por WhatsApp",
  ],
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: `${SITE_URL}/`,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  category: "food",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#780009",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es-CO"
      className={`${fraunces.variable} ${lato.variable} ${sourceCodePro.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-surface font-body text-on-surface">
        {children}
      </body>
    </html>
  );
}
