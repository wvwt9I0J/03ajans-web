import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { getWhatsAppNumber, setWhatsAppNumber } from "@/lib/repository";

const settingsSchema = z.object({
  whatsappNumber: z.string().trim().max(32),
});

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  const whatsappNumber = await getWhatsAppNumber();
  return NextResponse.json({ whatsappNumber });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const parsed = settingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Geçersiz telefon numarası" }, { status: 400 });
    }
    const saved = await setWhatsAppNumber(parsed.data.whatsappNumber);
    revalidatePath("/");
    revalidatePath("/iletisim");
    revalidatePath("/hakkimizda");
    return NextResponse.json({ ok: true, whatsappNumber: saved });
  } catch (err) {
    console.error("[api/admin/settings] PUT failed:", err);
    return NextResponse.json({ error: "Ayarlar kaydedilemedi" }, { status: 500 });
  }
}