import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { metric } from "@vercel/functions";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { deletePortfolioTopic, updatePortfolioTopic } from "@/lib/repository";

const optionalUrl = z
  .string()
  .trim()
  .optional()
  .nullable()
  .refine(
    (v) => !v || v.startsWith("http://") || v.startsWith("https://") || v.startsWith("/"),
    "Geçerli bir URL girin (https://...)"
  );

const updateTopicSchema = z.object({
  title: z.string().trim().min(1).max(160).optional(),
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
  sortOrder: z.number().int().min(0).optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = updateTopicSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Geçersiz veri" }, { status: 400 });
    }
    const topic = await updatePortfolioTopic(id, parsed.data);
    if (!topic) {
      return NextResponse.json({ error: "Konu bulunamadı" }, { status: 404 });
    }
    revalidatePath("/");
    revalidatePath("/portfolyo");
    return NextResponse.json({ topic });
  } catch (err) {
    console.error("[api/admin/topics/[id]] PATCH failed:", err);
    return NextResponse.json({ error: "Konu güncellenemedi" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const result = await deletePortfolioTopic(id);
    if (!result.deleted) {
      metric("portfolio.topic_deleted", 1, { outcome: "not_found" });
      return NextResponse.json({ error: "Konu bulunamadı" }, { status: 404 });
    }
    metric("portfolio.topic_deleted", 1, { outcome: "success" });
    revalidatePath("/");
    revalidatePath("/portfolyo");
    return NextResponse.json({ ok: true, blobDeletedCount: result.blobDeletedCount });
  } catch (err) {
    console.error("[api/admin/topics/[id]] DELETE failed:", err);
    metric("portfolio.topic_deleted", 1, { outcome: "error" });
    return NextResponse.json({ error: "Konu silinemedi" }, { status: 500 });
  }
}