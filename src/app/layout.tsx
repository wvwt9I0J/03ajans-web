import type { Metadata, Viewport } from "next";
import {
  Syne,
  Cormorant_Garamond,
  Manrope,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

const syne = Syne({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

// Reserved exclusively for /admin NLE studio SMPTE timecodes & inspector telemetry
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.03ajans.com";

export const viewport: Viewport = {
  themeColor: "#060608",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "03Ajans — Kreatif Prodüksiyon, Sosyal Medya ve Marka Evi",
    template: "%s | 03Ajans",
  },
  description:
    "03Ajans; grafik tasarım, sosyal medya içerik üretimi ve yönetimi, profesyonel video/fotoğraf prodüksiyonu ve kurumsal kimlik çözümleri sunan Afyonkarahisar merkezli kreatif prodüksiyon evidir.",
  keywords: [
    "03ajans",
    "03 ajans",
    "afyon reklam ajansı",
    "afyon prodüksiyon",
    "sosyal medya yönetimi",
    "video çekimi",
    "kurumsal kimlik",
    "grafik tasarım",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "03Ajans",
    title: "03Ajans — Kreatif Prodüksiyon, Sosyal Medya ve Marka Evi",
    description:
      "Vizyonunuz, ustalığımızla sahnede. Sahada prodüksiyon gücü, ekranda kalıcı marka kimliği.",
    images: [
      {
        url: "/media/images/ajans-02.webp",
        width: 1080,
        height: 1350,
        alt: "03Ajans",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "03Ajans — Kreatif Prodüksiyon ve Marka Evi",
    description:
      "Grafik tasarım, sosyal medya yönetimi, profesyonel saha prodüksiyonu ve kurumsal kimlik.",
    images: ["/media/images/ajans-02.webp"],
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "03Ajans",
  url: SITE_URL,
  logo: `${SITE_URL}/media/images/03ajanslogo-02.webp`,
  email: "info@03ajans.com",
  sameAs: ["https://www.instagram.com/03ajans/"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Afyonkarahisar",
    addressCountry: "TR",
  },
  areaServed: ["TR", "Global"],
  description:
    "Grafik tasarım, sosyal medya içerik üretimi ve yönetimi, profesyonel fotoğraf/video çekimi ve kurumsal kimlik çözümleri.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="tr"
      className={`${syne.variable} ${cormorant.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#060608] text-[#f4f2ec] selection:bg-[#cc1d1d] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}