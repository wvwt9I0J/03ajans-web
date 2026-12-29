import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  deleteContactMessage,
  listContactMessages,
  markContactMessageRead,
} from "@/lib/repository";

const patchSchema = z.object({
  id: z.string().min(1),
  isRead: z.boolean(),
});

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  try {
    const messages = await listContactMessages();
    return NextResponse.json({ messages });
  } catch (err) {
    console.error("[api/admin/messages] GET failed:", err);
    return NextResponse.json({ error: "Mesajlar alınamadı" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Geçersiz istek" }, { status: 400 });
    }
    const ok = await markContactMessageRead(parsed.data.id, parsed.data.isRead);
    return NextResponse.json({ ok });
  } catch (err) {
    console.error("[api/admin/messages] PATCH failed:", err);
    return NextResponse.json({ error: "Mesaj güncellenemedi" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "ID gerekli" }, { status: 400 });
    const ok = await deleteContactMessage(id);
    return NextResponse.json({ ok });
  } catch (err) {
    console.error("[api/admin/messages] DELETE failed:", err);
    return NextResponse.json({ error: "Mesaj silinemedi" }, { status: 500 });
  }
}