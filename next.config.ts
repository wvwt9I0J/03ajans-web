import path from "node:path";
import type { NextConfig } from "next";

const legacySectorSlugs = [
  "saglik-klinik-psikolog-diyetisyen",
  "e-ticaret-global-d2c",
  "cicekci-organizasyon-etkinlik",
  "turizm-termal-otel-konaklama",
  "mermer-madencilik-agir-sanayi-ihracat",
  "gida-gastronomi-fmcg-uretim",
  "insaat-mimarlik-gayrimenkul",
  "otomotiv-yedek-parca-teknik-servis",
  "egitim-kurs-akademik-pazarlama",
  "hukuk-danismanlik-finans",
  "tekstil-moda-giyim-ureticileri",
  "b2b-yazilim-teknoloji-saas",
];

const legacyServiceSlugs = [
  "sosyal-medya-yonetimi",
  "icerik-uretimi",
  "produksiyon-video-fotograf-cekim",
  "grafik-tasarim",
  "kurumsal-kimlik-web-tasarim",
  "sektorel-pazarlama",
];

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.public.blob.vercel-storage.com",
      },
      {
        protocol: "https",
        hostname: "**.blob.vercel-storage.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/03ajans-anasayfa.html", destination: "/", permanent: true },
      { source: "/03ajans-hakkimizda.html", destination: "/hakkimizda", permanent: true },
      { source: "/03ajans-portfolyo.html", destination: "/portfolyo", permanent: true },
      { source: "/projeler.html", destination: "/portfolyo", permanent: true },
      { source: "/03ajans-iletisim.html", destination: "/iletisim", permanent: true },
      { source: "/iletisim.html", destination: "/iletisim", permanent: true },
      { source: "/03-privacy-policy.html", destination: "/gizlilik-politikasi", permanent: true },
      { source: "/sektorel.html", destination: "/sektorel", permanent: true },
      { source: "/hizmetler.html", destination: "/hizmetler", permanent: true },
      ...legacySectorSlugs.flatMap((slug) => [
        { source: `/sektorel/${slug}.html`, destination: `/sektorel/${slug}`, permanent: true },
        { source: `/${slug}.html`, destination: `/sektorel/${slug}`, permanent: true },
      ]),
      ...legacyServiceSlugs.map((slug) => ({
        source: `/hizmetler/${slug}.html`,
        destination: `/hizmetler/${slug}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;