import type { Metadata } from "next";
import localFont from "next/font/local";
import { assets } from "@/lib/assets";
import { locales } from "@/lib/content";
import "./globals.css";

const displayFont = localFont({
  src: [
    { path: "./fonts/cormorant.woff2", weight: "400 600", style: "normal" },
    { path: "./fonts/cormorant-italic.woff2", weight: "400 600", style: "italic" },
  ],
  display: "swap",
  variable: "--font-cormorant",
});

const bodyFont = localFont({
  src: "./fonts/instrument-sans.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-instrument",
});

const title = "Hoshikuzu | Korean BBQ & Sushi na Abóboda";
const description = "Churrasco coreano à mesa e sushi para partilhar no Hoshikuzu, na Abóboda, São Domingos de Rana. Consulte o horário e reserve a sua mesa.";
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const socialImage = { url: assets.socialPreview, width: 1200, height: 630, alt: "Hoshikuzu, Korean BBQ & Sushi na Abóboda" };

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(`https://${siteUrl}`) : new URL("http://localhost:3000"),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: "Hoshikuzu",
    title,
    description,
    images: [socialImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={locales.pt} className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
