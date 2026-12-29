import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { asc, desc, eq } from "drizzle-orm";
import { ensureDatabaseSchema, getDb, hasDatabaseUrl } from "@/db";
import { contactMessages, portfolioMedia, portfolioTopics, siteSettings } from "@/db/schema";
import { cleanupStoredMediaUrls } from "./blob-cleanup";
import { buildSeedPortfolioTopics } from "./seed-data";
import type { ContactMessageItem, MediaKind, PortfolioMediaItem, PortfolioTopic } from "./types";

interface LocalStoreFile {
  topics: PortfolioTopic[];
  messages: ContactMessageItem[];
  settings?: Record<string, string>;
}

const LOCAL_STORE_PATH = path.join(process.cwd(), ".data", "dev-store.json");

function slugifyTurkish(input: string): string {
  const map: Record<string, string> = {
    ç: "c", ğ: "g", ı: "i", İ: "i", ö: "o", ş: "s", ü: "u",
    Ç: "c", Ğ: "g", Ö: "o", Ş: "s", Ü: "u",
  };
  return (
    input
      .split("")
      .map((ch) => map[ch] ?? ch)
      .join("")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `konu-${Date.now()}`
  );
}

function readLocalStore(): LocalStoreFile {
  try {
    if (fs.existsSync(LOCAL_STORE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(LOCAL_STORE_PATH, "utf8")) as LocalStoreFile;
      if (Array.isArray(parsed.topics) && parsed.topics.length > 0) {
        return {
          topics: parsed.topics,
          messages: Array.isArray(parsed.messages) ? parsed.messages : [],
        };
      }
    }
  } catch (err) {
    console.error("[repository] Local dev store read error:", err);
  }
  const seeded: LocalStoreFile = {
    topics: buildSeedPortfolioTopics(),
    messages: [],
  };
  writeLocalStore(seeded);
  return seeded;
}

function writeLocalStore(store: LocalStoreFile): void {
  try {
    fs.mkdirSync(path.dirname(LOCAL_STORE_PATH), { recursive: true });
    fs.writeFileSync(LOCAL_STORE_PATH, JSON.stringify(store, null, 2), "utf8");
  } catch (err) {
    console.error("[repository] Local dev store write error:", err);
  }
}

export async function seedDatabaseIfEmpty(): Promise<number> {
  if (!hasDatabaseUrl()) return 0;
  await ensureDatabaseSchema();
  const db = getDb();
  const existing = await db.select({ id: portfolioTopics.id }).from(portfolioTopics).limit(1);
  if (existing.length > 0) return 0;

  const seedTopics = buildSeedPortfolioTopics();
  for (const t of seedTopics) {
    const [inserted] = await db
      .insert(portfolioTopics)
      .values({
        id: t.id,
        slug: t.slug,
        title: t.title,
        sector: t.sector,
        description: t.description,
        coverUrl: t.coverUrl,
        websiteUrl: t.websiteUrl,
        instagramUrl: t.instagramUrl,
        youtubeUrl: t.youtubeUrl,
        linkedinUrl: t.linkedinUrl,
        otherSocialUrl: t.otherSocialUrl,
        featured: t.featured,
        published: t.published,
        sortOrder: t.sortOrder,
      })
      .onConflictDoNothing()
      .returning({ id: portfolioTopics.id });

    const topicId = inserted?.id ?? t.id;
    if (t.media.length > 0) {
      await db
        .insert(portfolioMedia)
        .values(
          t.media.map((m) => ({
            id: m.id,
            topicId,
            mediaType: m.mediaType,
            title: m.title,
            caption: m.caption,
            url: m.url,
            posterUrl: m.posterUrl,
            qualityLabel: m.qualityLabel,
            aspectRatio: m.aspectRatio,
            width: m.width,
            height: m.height,
            durationSec: m.durationSec,
            fileSizeBytes: m.fileSizeBytes,
            sortOrder: m.sortOrder,
          }))
        )
        .onConflictDoNothing();
    }
  }
  return seedTopics.length;
}

export async function listPortfolioTopics(options?: {
  includeUnpublished?: boolean;
}): Promise<PortfolioTopic[]> {
  const includeUnpublished = options?.includeUnpublished ?? false;

  if (hasDatabaseUrl()) {
    await seedDatabaseIfEmpty();
    const db = getDb();
    const topicRows = includeUnpublished
      ? await db.select().from(portfolioTopics).orderBy(asc(portfolioTopics.sortOrder), desc(portfolioTopics.createdAt))
      : await db
          .select()
          .from(portfolioTopics)
          .where(eq(portfolioTopics.published, true))
          .orderBy(asc(portfolioTopics.sortOrder), desc(portfolioTopics.createdAt));

    const mediaRows = await db
      .select()
      .from(portfolioMedia)
      .orderBy(asc(portfolioMedia.sortOrder), asc(portfolioMedia.createdAt));

    const byTopic = new Map<string, PortfolioMediaItem[]>();
    for (const row of mediaRows) {
      const list = byTopic.get(row.topicId) ?? [];
      list.push({
        id: row.id,
        topicId: row.topicId,
        mediaType: (row.mediaType === "image" ? "image" : "video") as MediaKind,
        title: row.title,
        caption: row.caption,
        url: row.url,
        posterUrl: row.posterUrl,
        qualityLabel: row.qualityLabel,
        aspectRatio: row.aspectRatio,
        width: row.width,
        height: row.height,
        durationSec: row.durationSec,
        fileSizeBytes: row.fileSizeBytes,
        sortOrder: row.sortOrder,
        createdAt: row.createdAt.toISOString(),
      });
      byTopic.set(row.topicId, list);
    }

    return topicRows.map((t) => ({
      id: t.id,
      slug: t.slug,
      title: t.title,
      sector: t.sector,
      description: t.description,
      coverUrl: t.coverUrl,
      websiteUrl: t.websiteUrl,
      instagramUrl: t.instagramUrl,
      youtubeUrl: t.youtubeUrl,
      linkedinUrl: t.linkedinUrl,
      otherSocialUrl: t.otherSocialUrl,
      featured: t.featured,
      published: t.published,
      sortOrder: t.sortOrder,
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString(),
      media: byTopic.get(t.id) ?? [],
    }));
  }

  const store = readLocalStore();
  return store.topics
    .filter((t) => includeUnpublished || t.published)
    .toSorted((a, b) => a.sortOrder - b.sortOrder)
    .map((t) => ({
      ...t,
      media: t.media.toSorted((a, b) => a.sortOrder - b.sortOrder),
    }));
}

export interface CreateTopicInput {
  title: string;
  sector?: string;
  description?: string;
  coverUrl?: string | null;
  websiteUrl?: string | null;
  instagramUrl?: string | null;
  youtubeUrl?: string | null;
  linkedinUrl?: string | null;
  otherSocialUrl?: string | null;
  featured?: boolean;
  published?: boolean;
}

export async function createPortfolioTopic(input: CreateTopicInput): Promise<PortfolioTopic> {
  const baseSlug = slugifyTurkish(input.title);
  const cleanUrl = (v?: string | null) => (v && v.trim().length > 0 ? v.trim() : null);

  if (hasDatabaseUrl()) {
    await ensureDatabaseSchema();
    const db = getDb();
    const existing = await db.select({ slug: portfolioTopics.slug }).from(portfolioTopics);
    const taken = new Set(existing.map((e) => e.slug));
    let slug = baseSlug;
    let n = 2;
    while (taken.has(slug)) slug = `${baseSlug}-${n++}`;

    const [created] = await db
      .insert(portfolioTopics)
      .values({
        slug,
        title: input.title.trim(),
        sector: input.sector?.trim() || "Kreatif Prodüksiyon",
        description: input.description?.trim() || "",
        coverUrl: cleanUrl(input.coverUrl),
        websiteUrl: cleanUrl(input.websiteUrl),
        instagramUrl: cleanUrl(input.instagramUrl),
        youtubeUrl: cleanUrl(input.youtubeUrl),
        linkedinUrl: cleanUrl(input.linkedinUrl),
        otherSocialUrl: cleanUrl(input.otherSocialUrl),
        featured: Boolean(input.featured),
        published: input.published ?? true,
        sortOrder: existing.length,
      })
      .returning();

    return {
      ...created,
      createdAt: created.createdAt.toISOString(),
      updatedAt: created.updatedAt.toISOString(),
      media: [],
    };
  }

  const store = readLocalStore();
  const taken = new Set(store.topics.map((t) => t.slug));
  let slug = baseSlug;
  let n = 2;
  while (taken.has(slug)) slug = `${baseSlug}-${n++}`;
  const now = new Date().toISOString();
  const topic: PortfolioTopic = {
    id: crypto.randomUUID(),
    slug,
    title: input.title.trim(),
    sector: input.sector?.trim() || "Kreatif Prodüksiyon",
    description: input.description?.trim() || "",
    coverUrl: cleanUrl(input.coverUrl),
    websiteUrl: cleanUrl(input.websiteUrl),
    instagramUrl: cleanUrl(input.instagramUrl),
    youtubeUrl: cleanUrl(input.youtubeUrl),
    linkedinUrl: cleanUrl(input.linkedinUrl),
    otherSocialUrl: cleanUrl(input.otherSocialUrl),
    featured: Boolean(input.featured),
    published: input.published ?? true,
    sortOrder: store.topics.length,
    createdAt: now,
    updatedAt: now,
    media: [],
  };
  store.topics.push(topic);
  writeLocalStore(store);
  return topic;
}

export async function updatePortfolioTopic(
  id: string,
  patch: Partial<CreateTopicInput> & { sortOrder?: number }
): Promise<PortfolioTopic | null> {
  const cleanOpt = (v: string | null | undefined) =>
    v === undefined ? undefined : v && v.trim().length > 0 ? v.trim() : null;

  if (hasDatabaseUrl()) {
    await ensureDatabaseSchema();
    const db = getDb();
    const updateValues: Record<string, unknown> = { updatedAt: new Date() };
    if (patch.title !== undefined) updateValues.title = patch.title.trim();
    if (patch.sector !== undefined) updateValues.sector = patch.sector.trim() || "Kreatif Prodüksiyon";
    if (patch.description !== undefined) updateValues.description = patch.description.trim();
    if (patch.coverUrl !== undefined) updateValues.coverUrl = cleanOpt(patch.coverUrl);
    if (patch.websiteUrl !== undefined) updateValues.websiteUrl = cleanOpt(patch.websiteUrl);
    if (patch.instagramUrl !== undefined) updateValues.instagramUrl = cleanOpt(patch.instagramUrl);
    if (patch.youtubeUrl !== undefined) updateValues.youtubeUrl = cleanOpt(patch.youtubeUrl);
    if (patch.linkedinUrl !== undefined) updateValues.linkedinUrl = cleanOpt(patch.linkedinUrl);
    if (patch.otherSocialUrl !== undefined) updateValues.otherSocialUrl = cleanOpt(patch.otherSocialUrl);
    if (patch.featured !== undefined) updateValues.featured = patch.featured;
    if (patch.published !== undefined) updateValues.published = patch.published;
    if (patch.sortOrder !== undefined) updateValues.sortOrder = patch.sortOrder;

    const [updated] = await db
      .update(portfolioTopics)
      .set(updateValues)
      .where(eq(portfolioTopics.id, id))
      .returning();

    if (!updated) return null;
    const topics = await listPortfolioTopics({ includeUnpublished: true });
    return topics.find((t) => t.id === id) ?? null;
  }

  const store = readLocalStore();
  const idx = store.topics.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  const cur = store.topics[idx];
  const updated: PortfolioTopic = {
    ...cur,
    title: patch.title !== undefined ? patch.title.trim() : cur.title,
    sector: patch.sector !== undefined ? patch.sector.trim() || "Kreatif Prodüksiyon" : cur.sector,
    description: patch.description !== undefined ? patch.description.trim() : cur.description,
    coverUrl: patch.coverUrl !== undefined ? cleanOpt(patch.coverUrl) ?? null : cur.coverUrl,
    websiteUrl: patch.websiteUrl !== undefined ? cleanOpt(patch.websiteUrl) ?? null : cur.websiteUrl,
    instagramUrl: patch.instagramUrl !== undefined ? cleanOpt(patch.instagramUrl) ?? null : cur.instagramUrl,
    youtubeUrl: patch.youtubeUrl !== undefined ? cleanOpt(patch.youtubeUrl) ?? null : cur.youtubeUrl,
    linkedinUrl: patch.linkedinUrl !== undefined ? cleanOpt(patch.linkedinUrl) ?? null : cur.linkedinUrl,
    otherSocialUrl: patch.otherSocialUrl !== undefined ? cleanOpt(patch.otherSocialUrl) ?? null : cur.otherSocialUrl,
    featured: patch.featured !== undefined ? patch.featured : cur.featured,
    published: patch.published !== undefined ? patch.published : cur.published,
    sortOrder: patch.sortOrder !== undefined ? patch.sortOrder : cur.sortOrder,
    updatedAt: new Date().toISOString(),
  };
  store.topics[idx] = updated;
  writeLocalStore(store);
  return updated;
}

export async function deletePortfolioTopic(
  id: string
): Promise<{ deleted: boolean; blobDeletedCount: number }> {
  if (hasDatabaseUrl()) {
    await ensureDatabaseSchema();
    const db = getDb();
    const mediaToDelete = await db
      .select({ url: portfolioMedia.url, posterUrl: portfolioMedia.posterUrl })
      .from(portfolioMedia)
      .where(eq(portfolioMedia.topicId, id));

    const deleted = await db
      .delete(portfolioTopics)
      .where(eq(portfolioTopics.id, id))
      .returning({ id: portfolioTopics.id, coverUrl: portfolioTopics.coverUrl });

    if (deleted.length === 0) return { deleted: false, blobDeletedCount: 0 };

    const remainingRows = await db
      .select({ url: portfolioMedia.url, posterUrl: portfolioMedia.posterUrl })
      .from(portfolioMedia);
    const stillUsed = new Set<string>();
    for (const r of remainingRows) {
      if (r.url) stillUsed.add(r.url);
      if (r.posterUrl) stillUsed.add(r.posterUrl);
    }
    const candidates = [
      deleted[0].coverUrl,
      ...mediaToDelete.flatMap((m) => [m.url, m.posterUrl]),
    ];
    const blobDeletedCount = await cleanupStoredMediaUrls(candidates, stillUsed);
    return { deleted: true, blobDeletedCount };
  }

  const store = readLocalStore();
  const target = store.topics.find((t) => t.id === id);
  if (!target) return { deleted: false, blobDeletedCount: 0 };

  store.topics = store.topics.filter((t) => t.id !== id);
  writeLocalStore(store);

  const stillUsed = new Set<string>();
  for (const t of store.topics) {
    if (t.coverUrl) stillUsed.add(t.coverUrl);
    for (const m of t.media) {
      stillUsed.add(m.url);
      if (m.posterUrl) stillUsed.add(m.posterUrl);
    }
  }
  const candidates = [target.coverUrl, ...target.media.flatMap((m) => [m.url, m.posterUrl])];
  const blobDeletedCount = await cleanupStoredMediaUrls(candidates, stillUsed);
  return { deleted: true, blobDeletedCount };
}

export interface AddMediaInput {
  topicId: string;
  mediaType: MediaKind;
  title: string;
  caption?: string;
  url: string;
  posterUrl?: string | null;
  qualityLabel?: string;
  aspectRatio?: string;
  width?: number | null;
  height?: number | null;
  durationSec?: number | null;
  fileSizeBytes?: number | null;
}

export async function addPortfolioMedia(input: AddMediaInput): Promise<PortfolioMediaItem> {
  if (hasDatabaseUrl()) {
    await ensureDatabaseSchema();
    const db = getDb();
    const existing = await db.select({ id: portfolioMedia.id }).from(portfolioMedia).where(eq(portfolioMedia.topicId, input.topicId));

    const [row] = await db
      .insert(portfolioMedia)
      .values({
        topicId: input.topicId,
        mediaType: input.mediaType,
        title: input.title.trim(),
        caption: input.caption?.trim() || "",
        url: input.url.trim(),
        posterUrl: input.posterUrl?.trim() || null,
        qualityLabel: input.qualityLabel?.trim() || (input.mediaType === "video" ? "4K / Master" : "High Res"),
        aspectRatio: input.aspectRatio?.trim() || "9:16",
        width: input.width ?? null,
        height: input.height ?? null,
        durationSec: input.durationSec ?? null,
        fileSizeBytes: input.fileSizeBytes ?? null,
        sortOrder: existing.length,
      })
      .returning();

    const [topic] = await db.select({ coverUrl: portfolioTopics.coverUrl }).from(portfolioTopics).where(eq(portfolioTopics.id, input.topicId)).limit(1);
    if (topic && !topic.coverUrl) {
      await db.update(portfolioTopics).set({ coverUrl: row.posterUrl ?? row.url, updatedAt: new Date() }).where(eq(portfolioTopics.id, input.topicId));
    }

    return {
      ...row,
      mediaType: (row.mediaType === "image" ? "image" : "video") as MediaKind,
      createdAt: row.createdAt.toISOString(),
    };
  }

  const store = readLocalStore();
  const topic = store.topics.find((t) => t.id === input.topicId);
  if (!topic) throw new Error("Topic not found");
  const item: PortfolioMediaItem = {
    id: crypto.randomUUID(),
    topicId: input.topicId,
    mediaType: input.mediaType,
    title: input.title.trim(),
    caption: input.caption?.trim() || "",
    url: input.url.trim(),
    posterUrl: input.posterUrl?.trim() || null,
    qualityLabel: input.qualityLabel?.trim() || (input.mediaType === "video" ? "4K / Master" : "High Res"),
    aspectRatio: input.aspectRatio?.trim() || "9:16",
    width: input.width ?? null,
    height: input.height ?? null,
    durationSec: input.durationSec ?? null,
    fileSizeBytes: input.fileSizeBytes ?? null,
    sortOrder: topic.media.length,
    createdAt: new Date().toISOString(),
  };
  topic.media.push(item);
  if (!topic.coverUrl) topic.coverUrl = item.posterUrl ?? item.url;
  topic.updatedAt = new Date().toISOString();
  writeLocalStore(store);
  return item;
}

export async function updatePortfolioMedia(
  id: string,
  patch: Partial<Omit<AddMediaInput, "topicId">> & { sortOrder?: number }
): Promise<PortfolioMediaItem | null> {
  if (hasDatabaseUrl()) {
    await ensureDatabaseSchema();
    const db = getDb();
    const values: Record<string, unknown> = {};
    if (patch.title !== undefined) values.title = patch.title.trim();
    if (patch.caption !== undefined) values.caption = patch.caption.trim();
    if (patch.url !== undefined) values.url = patch.url.trim();
    if (patch.posterUrl !== undefined) values.posterUrl = patch.posterUrl ? patch.posterUrl.trim() : null;
    if (patch.qualityLabel !== undefined) values.qualityLabel = patch.qualityLabel.trim();
    if (patch.aspectRatio !== undefined) values.aspectRatio = patch.aspectRatio.trim();
    if (patch.sortOrder !== undefined) values.sortOrder = patch.sortOrder;

    const [updated] = await db.update(portfolioMedia).set(values).where(eq(portfolioMedia.id, id)).returning();
    if (!updated) return null;
    return {
      ...updated,
      mediaType: (updated.mediaType === "image" ? "image" : "video") as MediaKind,
      createdAt: updated.createdAt.toISOString(),
    };
  }

  const store = readLocalStore();
  for (const topic of store.topics) {
    const idx = topic.media.findIndex((m) => m.id === id);
    if (idx !== -1) {
      const cur = topic.media[idx];
      const next: PortfolioMediaItem = {
        ...cur,
        title: patch.title !== undefined ? patch.title.trim() : cur.title,
        caption: patch.caption !== undefined ? patch.caption.trim() : cur.caption,
        url: patch.url !== undefined ? patch.url.trim() : cur.url,
        posterUrl: patch.posterUrl !== undefined ? (patch.posterUrl ? patch.posterUrl.trim() : null) : cur.posterUrl,
        qualityLabel: patch.qualityLabel !== undefined ? patch.qualityLabel.trim() : cur.qualityLabel,
        aspectRatio: patch.aspectRatio !== undefined ? patch.aspectRatio.trim() : cur.aspectRatio,
        sortOrder: patch.sortOrder !== undefined ? patch.sortOrder : cur.sortOrder,
      };
      topic.media[idx] = next;
      topic.updatedAt = new Date().toISOString();
      writeLocalStore(store);
      return next;
    }
  }
  return null;
}

export async function deletePortfolioMedia(
  id: string
): Promise<{ deleted: boolean; blobDeletedCount: number; nextCoverUrl?: string | null }> {
  if (hasDatabaseUrl()) {
    await ensureDatabaseSchema();
    const db = getDb();
    const deleted = await db
      .delete(portfolioMedia)
      .where(eq(portfolioMedia.id, id))
      .returning({
        id: portfolioMedia.id,
        topicId: portfolioMedia.topicId,
        url: portfolioMedia.url,
        posterUrl: portfolioMedia.posterUrl,
      });

    if (deleted.length === 0) return { deleted: false, blobDeletedCount: 0 };
    const removed = deleted[0];

    const [topic] = await db
      .select({ coverUrl: portfolioTopics.coverUrl })
      .from(portfolioTopics)
      .where(eq(portfolioTopics.id, removed.topicId))
      .limit(1);

    let nextCoverUrl: string | null | undefined = topic?.coverUrl;
    if (topic && (topic.coverUrl === removed.url || topic.coverUrl === removed.posterUrl)) {
      const sibling = await db
        .select({ url: portfolioMedia.url, posterUrl: portfolioMedia.posterUrl })
        .from(portfolioMedia)
        .where(eq(portfolioMedia.topicId, removed.topicId))
        .orderBy(asc(portfolioMedia.sortOrder))
        .limit(1);
      nextCoverUrl = sibling[0] ? sibling[0].posterUrl ?? sibling[0].url : null;
      await db
        .update(portfolioTopics)
        .set({ coverUrl: nextCoverUrl, updatedAt: new Date() })
        .where(eq(portfolioTopics.id, removed.topicId));
    }

    const remainingRows = await db
      .select({ url: portfolioMedia.url, posterUrl: portfolioMedia.posterUrl })
      .from(portfolioMedia);
    const stillUsed = new Set<string>();
    for (const r of remainingRows) {
      if (r.url) stillUsed.add(r.url);
      if (r.posterUrl) stillUsed.add(r.posterUrl);
    }
    const blobDeletedCount = await cleanupStoredMediaUrls(
      [removed.url, removed.posterUrl],
      stillUsed
    );
    return { deleted: true, blobDeletedCount, nextCoverUrl };
  }

  const store = readLocalStore();
  for (const topic of store.topics) {
    const target = topic.media.find((m) => m.id === id);
    if (!target) continue;
    topic.media = topic.media.filter((m) => m.id !== id);
    if (topic.coverUrl === target.url || topic.coverUrl === target.posterUrl) {
      topic.coverUrl = topic.media[0] ? topic.media[0].posterUrl ?? topic.media[0].url : null;
    }
    topic.updatedAt = new Date().toISOString();
    writeLocalStore(store);

    const stillUsed = new Set<string>();
    for (const t of store.topics) {
      if (t.coverUrl) stillUsed.add(t.coverUrl);
      for (const m of t.media) {
        stillUsed.add(m.url);
        if (m.posterUrl) stillUsed.add(m.posterUrl);
      }
    }
    const blobDeletedCount = await cleanupStoredMediaUrls(
      [target.url, target.posterUrl],
      stillUsed
    );
    return { deleted: true, blobDeletedCount, nextCoverUrl: topic.coverUrl };
  }
  return { deleted: false, blobDeletedCount: 0 };
}

export async function reorderTopicMedia(topicId: string, orderedIds: string[]): Promise<void> {
  if (hasDatabaseUrl()) {
    await ensureDatabaseSchema();
    const db = getDb();
    await Promise.all(
      orderedIds.map((mediaId, idx) =>
        db.update(portfolioMedia).set({ sortOrder: idx }).where(eq(portfolioMedia.id, mediaId))
      )
    );
    return;
  }
  const store = readLocalStore();
  const topic = store.topics.find((t) => t.id === topicId);
  if (!topic) return;
  const orderMap = new Map(orderedIds.map((mid, i) => [mid, i]));
  topic.media = topic.media
    .map((m) => ({ ...m, sortOrder: orderMap.get(m.id) ?? m.sortOrder }))
    .toSorted((a, b) => a.sortOrder - b.sortOrder);
  writeLocalStore(store);
}

export async function createContactMessage(input: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
}): Promise<ContactMessageItem> {
  if (hasDatabaseUrl()) {
    await ensureDatabaseSchema();
    const db = getDb();
    const [row] = await db
      .insert(contactMessages)
      .values({
        name: input.name.trim(),
        email: input.email.trim(),
        phone: input.phone?.trim() || null,
        company: input.company?.trim() || null,
        service: input.service?.trim() || null,
        message: input.message.trim(),
      })
      .returning();
    return { ...row, createdAt: row.createdAt.toISOString() };
  }
  const store = readLocalStore();
  const item: ContactMessageItem = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone?.trim() || null,
    company: input.company?.trim() || null,
    service: input.service?.trim() || null,
    message: input.message.trim(),
    isRead: false,
    createdAt: new Date().toISOString(),
  };
  store.messages.unshift(item);
  writeLocalStore(store);
  return item;
}

export async function listContactMessages(): Promise<ContactMessageItem[]> {
  if (hasDatabaseUrl()) {
    await ensureDatabaseSchema();
    const db = getDb();
    const rows = await db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
    return rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }));
  }
  return readLocalStore().messages;
}

export async function markContactMessageRead(id: string, isRead: boolean): Promise<boolean> {
  if (hasDatabaseUrl()) {
    await ensureDatabaseSchema();
    const db = getDb();
    const rows = await db.update(contactMessages).set({ isRead }).where(eq(contactMessages.id, id)).returning({ id: contactMessages.id });
    return rows.length > 0;
  }
  const store = readLocalStore();
  const item = store.messages.find((m) => m.id === id);
  if (!item) return false;
  item.isRead = isRead;
  writeLocalStore(store);
  return true;
}

export async function deleteContactMessage(id: string): Promise<boolean> {
  if (hasDatabaseUrl()) {
    await ensureDatabaseSchema();
    const db = getDb();
    const rows = await db.delete(contactMessages).where(eq(contactMessages.id, id)).returning({ id: contactMessages.id });
    return rows.length > 0;
  }
  const store = readLocalStore();
  const before = store.messages.length;
  store.messages = store.messages.filter((m) => m.id !== id);
  if (store.messages.length !== before) {
    writeLocalStore(store);
    return true;
  }
  return false;
}

export function normalizeWhatsAppDigits(raw: string | null | undefined): string {
  const digits = (raw ?? "").replace(/\D+/g, "");
  if (!digits) return "";
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return `90${digits.slice(1)}`;
  if (digits.length === 10 && digits.startsWith("5")) return `90${digits}`;
  return digits;
}

export async function getWhatsAppNumber(): Promise<string> {
  const envFallback = normalizeWhatsAppDigits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
  if (hasDatabaseUrl()) {
    try {
      await ensureDatabaseSchema();
      const db = getDb();
      const rows = await db
        .select({ value: siteSettings.value })
        .from(siteSettings)
        .where(eq(siteSettings.key, "whatsapp_number"))
        .limit(1);
      if (rows.length > 0 && rows[0].value.trim()) {
        return normalizeWhatsAppDigits(rows[0].value);
      }
    } catch (err) {
      console.error("[repository] getWhatsAppNumber failed:", err);
    }
    return envFallback;
  }
  const store = readLocalStore();
  return normalizeWhatsAppDigits(store.settings?.whatsapp_number) || envFallback;
}

export async function setWhatsAppNumber(rawPhone: string): Promise<string> {
  const normalized = normalizeWhatsAppDigits(rawPhone);
  if (hasDatabaseUrl()) {
    await ensureDatabaseSchema();
    const db = getDb();
    await db
      .insert(siteSettings)
      .values({ key: "whatsapp_number", value: normalized, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: { value: normalized, updatedAt: new Date() },
      });
    return normalized;
  }
  const store = readLocalStore();
  store.settings = { ...(store.settings ?? {}), whatsapp_number: normalized };
  writeLocalStore(store);
  return normalized;
}