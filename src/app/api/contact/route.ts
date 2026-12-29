import { NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import { z } from "zod";
import { createContactMessage, getWhatsAppNumber } from "@/lib/repository";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Ad soyad en az 2 karakter olmalı").max(120),
  email: z.string().trim().email("Geçerli bir e-posta adresi girin").max(180),
  phone: z.string().trim().max(40).optional(),
  company: z.string().trim().max(120).optional(),
  service: z.string().trim().max(120).optional(),
  message: z.string().trim().min(5, "Mesajınız en az 5 karakter olmalı").max(4000),
});

export async function GET() {
  try {
    const whatsappNumber = await getWhatsAppNumber();
    return NextResponse.json({ whatsappNumber });
  } catch (err) {
    console.error("[api/contact] GET settings failed:", err);
    return NextResponse.json({ whatsappNumber: "" });
  }
}

export async function POST(request: Request) {
  const startedAt = performance.now();
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      metric("contact.submitted", 1, { outcome: "invalid" });
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Form alanlarını kontrol edin" },
        { status: 400 }
      );
    }

    const [saved, whatsappNumber] = await Promise.all([
      createContactMessage(parsed.data),
      getWhatsAppNumber(),
    ]);
    metric("contact.submitted", 1, { outcome: "success" });
    return NextResponse.json({ ok: true, id: saved.id, whatsappNumber }, { status: 201 });
  } catch (err) {
    console.error("[api/contact] POST failed:", err);
    metric("contact.submitted", 1, { outcome: "error" });
    return NextResponse.json(
      { error: "Mesaj gönderilemedi, lütfen tekrar deneyin" },
      { status: 500 }
    );
  } finally {
    metric("contact.duration_ms", performance.now() - startedAt);
  }
}