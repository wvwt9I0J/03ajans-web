import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { metric } from "@vercel/functions";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { addPortfolioMedia, reorderTopicMedia } from "@/lib/repository";

const createMediaSchema = z.object({
  topicId: z.string().min(1),
  mediaType: z.enum(["video", "image"]),
  title: z.string().trim().min(1, "Medya başlığı gerekli").max(200),
  caption: z.string().trim().max(1000).optional(),
  url: z.string().trim().min(1),
  posterUrl: z.string().trim().nullable().optional(),
  qualityLabel: z.string().trim().max(60).optional(),
  aspectRatio: z.string().trim().max(20).optional(),
  width: z.number().int().positive().nullable().optional(),
  height: z.number().int().positive().nullable().optional(),
  durationSec: z.number().nonnegative().nullable().optional(),
  fileSizeBytes: z.number().nonnegative().nullable().optional(),
});

const reorderSchema = z.object({
  topicId: z.string().min(1),
  orderedIds: z.array(z.string().min(1)).min(1),
});

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const parsed = createMediaSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Geçersiz medya" }, { status: 400 });
    }
    const item = await addPortfolioMedia(parsed.data);
    metric("portfolio.media_added", 1, { outcome: "success", type: parsed.data.mediaType });
    revalidatePath("/");
    revalidatePath("/portfolyo");
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    console.error("[api/admin/media] POST failed:", err);
    metric("portfolio.media_added", 1, { outcome: "error" });
    return NextResponse.json({ error: "Medya eklenemedi" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const parsed = reorderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Sıralama verisi geçersiz" }, { status: 400 });
    }
    await reorderTopicMedia(parsed.data.topicId, parsed.data.orderedIds);
    revalidatePath("/");
    revalidatePath("/portfolyo");
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/admin/media] PUT reorder failed:", err);
    return NextResponse.json({ error: "Sıralama kaydedilemedi" }, { status: 500 });
  }
}