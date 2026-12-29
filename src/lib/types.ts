export type MediaKind = "video" | "image";

export interface PortfolioMediaItem {
  id: string;
  topicId: string;
  mediaType: MediaKind;
  title: string;
  caption: string;
  url: string;
  posterUrl: string | null;
  qualityLabel: string;
  aspectRatio: string;
  width: number | null;
  height: number | null;
  durationSec: number | null;
  fileSizeBytes: number | null;
  sortOrder: number;
  createdAt: string;
}

export interface PortfolioTopic {
  id: string;
  slug: string;
  title: string;
  sector: string;
  description: string;
  coverUrl: string | null;
  websiteUrl: string | null;
  instagramUrl: string | null;
  youtubeUrl: string | null;
  linkedinUrl: string | null;
  otherSocialUrl: string | null;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  media: PortfolioMediaItem[];
}

export interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string | null;
  message: string;
  isRead: boolean;
  createdAt: string;
}