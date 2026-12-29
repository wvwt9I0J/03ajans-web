import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { metric } from "@vercel/functions";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { createPortfolioTopic, listPortfolioTopics } from "@/lib/repository";

const optionalUrl = z
  .string()
  .trim()
  .optional()
  .nullable()
  .refine(
    (v) => !v || v.startsWith("http://") || v.startsWith("https://") || v.startsWith("/"),
    "Geçerli bir URL girin (https://...)"
  );

const createTopicSchema = z.object({
  title: z.string().trim().min(1, "Konu başlığı gerekli").max(160),
  sector: z.string().trim().max(120).optional(),
  description: z.string().trim().max(4000).optional(),
  coverUrl: optionalUrl,
  websiteUrl: optionalUrl,
  instagramUrl: optionalUrl,
  youtubeUrl: optionalUrl,
  linkedinUrl: optionalUrl,
  otherSocialUrl: optionalUrl,
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
});

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  try {
    const topics = await listPortfolioTopics({ includeUnpublished: true });
    return NextResponse.json({ topics });
  } catch (err) {
    console.error("[api/admin/topics] GET failed:", err);
    return NextResponse.json({ error: "Konular yüklenemedi" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const parsed = createTopicSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Geçersiz veri" }, { status: 400 });
    }
    const topic = await createPortfolioTopic(parsed.data);
    metric("portfolio.topic_created", 1, { outcome: "success" });
    revalidatePath("/");
    revalidatePath("/portfolyo");
    return NextResponse.json({ topic }, { status: 201 });
  } catch (err) {
    console.error("[api/admin/topics] POST failed:", err);
    metric("portfolio.topic_created", 1, { outcome: "error" });
    return NextResponse.json({ error: "Konu oluşturulamadı" }, { status: 500 });
  }
}