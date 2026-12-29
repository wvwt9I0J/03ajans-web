import crypto from "node:crypto";
import { getImagesByGroup, getVideosByGroup } from "./media-urls";
import type { PortfolioTopic } from "./types";

interface SeedTopicConfig {
  slug: string;
  title: string;
  sector: string;
  description: string;
  featured: boolean;
  group: string;
  websiteUrl?: string;
  instagramUrl?: string;
  mediaKind: "video" | "image" | "both";
}

const SEED_CONFIGS: SeedTopicConfig[] = [
  {
    slug: "nuvera-concept",
    title: "Nuvera Concept",
    sector: "Moda & Yaşam Tarzı Prodüksiyonu",
    description:
      "Nuvera Concept için dikey Reels serileri, konsept ışık kurgusu ve koleksiyon atmosferini öne çıkaran sinematik video prodüksiyonları.",
    featured: true,
    group: "nuvera-concept",
    instagramUrl: "https://www.instagram.com/nuveraconcept/",
    mediaKind: "video",
  },
  {
    slug: "karat-flowers",
    title: "Karat Flowers",
    sector: "Çiçekçilik & Etkinlik Prodüksiyonu",
    description:
      "Karat Flowers atölye ve özel gün tasarımları için yakın plan doku çekimleri, ritmik kurgu ve sosyal medya Reels yönetimi.",
    featured: true,
    group: "karat-flowers",
    mediaKind: "video",
  },
  {
    slug: "emin-psikoloji",
    title: "Emin Psikoloji",
    sector: "Sağlık & Klinik İletişimi",
    description:
      "Emin Psikoloji için danışan güvenini merkeze alan uzman video serileri, stüdyo ses-görüntü prodüksiyonu ve düzenli sosyal medya içerikleri.",
    featured: true,
    group: "emin-psikoloji",
    instagramUrl: "https://www.instagram.com/eminpsikoloji/",
    mediaKind: "video",
  },
  {
    slug: "psikolog-nida-bakar",
    title: "Psikolog Nida Bakar",
    sector: "Sağlık & Uzman İçerik Üretimi",
    description:
      "Psikolog Nida Bakar için sade, anlaşılır ve yüksek erişimli bilgilendirici Reels prodüksiyonları ve kişisel marka konumlandırması.",
    featured: true,
    group: "psikolog-nida-bakar",
    mediaKind: "video",
  },
  {
    slug: "03ajans-showreel",
    title: "03Ajans Stüdyo Reel",
    sector: "Ajans & Marka Algısı",
    description:
      "Tasarım algısı, kurgu ritmi ve görsel hikâye anlatımını bir araya getiren 03Ajans stüdyo manifestosu.",
    featured: true,
    group: "03ajans-showreel",
    instagramUrl: "https://www.instagram.com/03ajans/",
    websiteUrl: "https://www.03ajans.com",
    mediaKind: "video",
  },
  {
    slug: "demak-havacilik",
    title: "Demak Havacılık",
    sector: "Havacılık & Yüksek Mühendislik",
    description:
      "Demak Havacılık için kurumsal görsel kimlik uygulamaları, teknik iletişim tasarımları ve sosyal medya serileri.",
    featured: true,
    group: "demak-havacilik",
    mediaKind: "image",
  },
  {
    slug: "anadolu-kesici-takimlar",
    title: "Anadolu Kesici Takımlar",
    sector: "Ağır Sanayi & Hassas Üretim",
    description:
      "Endüstriyel kesici takım üretimi için teknik görsel dil, ürün odaklı sosyal medya tasarımı ve B2B marka iletişimi.",
    featured: false,
    group: "anadolu-kesici-takimlar",
    mediaKind: "image",
  },
  {
    slug: "bozbay-dokum",
    title: "Bozbay Döküm",
    sector: "Metalurji & Döküm Sanayi",
    description:
      "Bozbay Döküm üretim tesisinin ölçeğini ve kurumsal gücünü öne çıkaran görsel iletişim ve katalog sistemleri.",
    featured: false,
    group: "bozbay-dokum",
    mediaKind: "image",
  },
  {
    slug: "mia-hill-hotel",
    title: "Mia Hill Hotel",
    sector: "Turizm & Butik Konaklama",
    description:
      "Mia Hill Bodrum için yüksek sezon sosyal medya yönetimi, mimari görsel sunum ve konaklama deneyimi sanat yönetimi.",
    featured: true,
    group: "mia-hill-hotel",
    mediaKind: "image",
  },
  {
    slug: "the-la-perla",
    title: "The La Perla",
    sector: "Konaklama & Yaşam Alanı",
    description:
      "The La Perla için zarif tipografi, atmosfer odaklı dijital vitrin ve düzenli görsel iletişim kampanyaları.",
    featured: false,
    group: "the-la-perla",
    mediaKind: "image",
  },
  {
    slug: "tredium",
    title: "Tredium",
    sector: "Enerji & Batarya Teknolojisi",
    description:
      "Tredium enerji ve batarya çözümleri için modern ürün görselleştirme, teknik infografik ve sosyal medya içerikleri.",
    featured: false,
    group: "tredium",
    mediaKind: "image",
  },
  {
    slug: "diktas",
    title: "Diktaş Soğutma",
    sector: "Endüstriyel Soğutma & Ekipman",
    description:
      "Diktaş için endüstriyel ürün tanıtımı, kurumsal sosyal medya yönetimi ve baskı/katalog tasarımları.",
    featured: false,
    group: "diktas",
    mediaKind: "image",
  },
  {
    slug: "metalsan",
    title: "Metalsan",
    sector: "Metal İşleme & İhracat",
    description:
      "Metalsan B2B ihracat hedeflerine uygun teknik tasarım serileri ve kurumsal görsel bütünlük.",
    featured: false,
    group: "metalsan",
    mediaKind: "image",
  },
  {
    slug: "daysoft",
    title: "Daysoft",
    sector: "Yazılım & Teknoloji",
    description:
      "Daysoft teknoloji çözümleri için dijital kampanya kreatifleri, arayüz odaklı iletişim ve sosyal medya yönetimi.",
    featured: false,
    group: "daysoft",
    mediaKind: "image",
  },
  {
    slug: "anka-aluminyum",
    title: "Anka Alüminyum",
    sector: "Mimari Alüminyum & Yapı",
    description:
      "Anka Alüminyum için mimari cephe ve sistem odaklı kurumsal görsel tasarımlar.",
    featured: false,
    group: "anka-aluminyum",
    mediaKind: "image",
  },
  {
    slug: "lotus-dental",
    title: "Lotus Dental",
    sector: "Sağlık & Kurumsal Kimlik",
    description:
      "Lotus Dental için açık hava raket/billboard tasarımları, kurumsal ajanda ve basılı marka materyalleri.",
    featured: false,
    group: "lotus-dental",
    mediaKind: "image",
  },
];

function deterministicUuid(seed: string): string {
  const hash = crypto.createHash("sha256").update(seed).digest("hex");
  return `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16)}-a${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
}

export function buildSeedPortfolioTopics(): PortfolioTopic[] {
  const now = new Date().toISOString();
  const topics: PortfolioTopic[] = [];

  SEED_CONFIGS.forEach((cfg, idx) => {
    const topicId = deterministicUuid(`topic:${cfg.slug}`);
    const videos = cfg.mediaKind !== "image" ? getVideosByGroup(cfg.group) : [];
    const images = cfg.mediaKind !== "video" ? getImagesByGroup(cfg.group) : [];

    const media = [
      ...videos.map((v, vIdx) => ({
        id: deterministicUuid(`media:${cfg.slug}:v:${v.id}`),
        topicId,
        mediaType: "video" as const,
        title: `${cfg.title} — Reel ${String(vIdx + 1).padStart(2, "0")}`,
        caption: `${cfg.sector} · ${v.qualityLabel}`,
        url: v.url,
        posterUrl: v.posterPath,
        qualityLabel: v.qualityLabel,
        aspectRatio: v.aspectRatio,
        width: v.width || null,
        height: v.height || null,
        durationSec: v.durationSec || null,
        fileSizeBytes: v.optimizedBytes || null,
        sortOrder: vIdx,
        createdAt: now,
      })),
      ...images.map((im, iIdx) => ({
        id: deterministicUuid(`media:${cfg.slug}:i:${im.id}`),
        topicId,
        mediaType: "image" as const,
        title: `${cfg.title} — Tasarım ${String(iIdx + 1).padStart(2, "0")}`,
        caption: `${im.width}×${im.height} · WebP Optimize`,
        url: im.publicPath,
        posterUrl: im.publicPath,
        qualityLabel: im.width >= 1920 ? "Full HD+" : "High Res WebP",
        aspectRatio: im.width && im.height ? (im.width > im.height ? "16:9" : im.width === im.height ? "1:1" : "4:5") : "4:5",
        width: im.width || null,
        height: im.height || null,
        durationSec: null,
        fileSizeBytes: im.optimizedBytes || null,
        sortOrder: videos.length + iIdx,
        createdAt: now,
      })),
    ];

    if (media.length === 0) return;

    const coverUrl =
      media[0].mediaType === "video"
        ? media[0].posterUrl ?? media[0].url
        : media[0].url;

    topics.push({
      id: topicId,
      slug: cfg.slug,
      title: cfg.title,
      sector: cfg.sector,
      description: cfg.description,
      coverUrl,
      websiteUrl: cfg.websiteUrl ?? null,
      instagramUrl: cfg.instagramUrl ?? null,
      youtubeUrl: null,
      linkedinUrl: null,
      otherSocialUrl: null,
      featured: cfg.featured,
      published: true,
      sortOrder: idx,
      createdAt: now,
      updatedAt: now,
      media,
    });
  });

  return topics;
}