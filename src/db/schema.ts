import {
  pgTable,
  serial,
  uuid,
  text,
  boolean,
  integer,
  doublePrecision,
  bigint,
  timestamp,
  index,
} from "drizzle-orm/pg-core";

export const adminCredentials = pgTable("admin_credentials", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const portfolioTopics = pgTable(
  "portfolio_topics",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    sector: text("sector").notNull().default("Kreatif Prodüksiyon"),
    description: text("description").notNull().default(""),
    coverUrl: text("cover_url"),
    websiteUrl: text("website_url"),
    instagramUrl: text("instagram_url"),
    youtubeUrl: text("youtube_url"),
    linkedinUrl: text("linkedin_url"),
    otherSocialUrl: text("other_social_url"),
    featured: boolean("featured").notNull().default(false),
    published: boolean("published").notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("portfolio_topics_pub_order_idx").on(table.published, table.sortOrder)]
);

export const portfolioMedia = pgTable(
  "portfolio_media",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    topicId: uuid("topic_id")
      .notNull()
      .references(() => portfolioTopics.id, { onDelete: "cascade" }),
    mediaType: text("media_type").notNull(), // "video" | "image"
    title: text("title").notNull(),
    caption: text("caption").notNull().default(""),
    url: text("url").notNull(),
    posterUrl: text("poster_url"),
    qualityLabel: text("quality_label").notNull().default("1080p Full HD"),
    aspectRatio: text("aspect_ratio").notNull().default("9:16"),
    width: integer("width"),
    height: integer("height"),
    durationSec: doublePrecision("duration_sec"),
    fileSizeBytes: bigint("file_size_bytes", { mode: "number" }),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("portfolio_media_topic_order_idx").on(table.topicId, table.sortOrder)]
);

export const contactMessages = pgTable(
  "contact_messages",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    company: text("company"),
    service: text("service"),
    message: text("message").notNull(),
    isRead: boolean("is_read").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("contact_messages_read_created_idx").on(table.isRead, table.createdAt)]
);

export const siteSettings = pgTable("site_settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
