import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { metric } from "@vercel/functions";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { deletePortfolioMedia, updatePortfolioMedia } from "@/lib/repository";

const updateMediaSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  caption: z.string().trim().max(1000).optional(),
  url: z.string().trim().min(1).optional(),
  posterUrl: z.string().trim().nullable().optional(),
  qualityLabel: z.string().trim().max(60).optional(),
  aspectRatio: z.string().trim().max(20).optional(),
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
    const parsed = updateMediaSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Geçersiz veri" }, { status: 400 });
    }
    const item = await updatePortfolioMedia(id, parsed.data);
    if (!item) {
      return NextResponse.json({ error: "Medya bulunamadı" }, { status: 404 });
    }
    revalidatePath("/");
    revalidatePath("/portfolyo");
    return NextResponse.json({ item });
  } catch (err) {
    console.error("[api/admin/media/[id]] PATCH failed:", err);
    return NextResponse.json({ error: "Medya güncellenemedi" }, { status: 500 });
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
    const result = await deletePortfolioMedia(id);
    if (!result.deleted) {
      metric("portfolio.media_deleted", 1, { outcome: "not_found" });
      return NextResponse.json({ error: "Medya bulunamadı" }, { status: 404 });
    }
    metric("portfolio.media_deleted", 1, { outcome: "success" });
    revalidatePath("/");
    revalidatePath("/portfolyo");
    return NextResponse.json({
      ok: true,
      blobDeletedCount: result.blobDeletedCount,
      nextCoverUrl: result.nextCoverUrl ?? null,
    });
  } catch (err) {
    console.error("[api/admin/media/[id]] DELETE failed:", err);
    metric("portfolio.media_deleted", 1, { outcome: "error" });
    return NextResponse.json({ error: "Medya silinemedi" }, { status: 500 });
  }
}