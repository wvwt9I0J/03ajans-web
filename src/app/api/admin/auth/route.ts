import { NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import { z } from "zod";
import { hasDatabaseUrl } from "@/db";
import {
  isAdminAuthenticated,
  SESSION_COOKIE_NAME,
  signSessionToken,
  updateAdminPassword,
  verifyAdminPassword,
} from "@/lib/auth";

const loginSchema = z.object({
  password: z.string().min(1),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8, "Yeni şifre en az 8 karakter olmalı").max(128),
});

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    storageMode: hasDatabaseUrl() ? "postgres" : "local-dev",
    blobConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
  });
}

export async function POST(request: Request) {
  const startedAt = performance.now();
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      metric("admin.auth_attempt", 1, { outcome: "invalid" });
      return NextResponse.json({ error: "Şifre gerekli" }, { status: 400 });
    }

    const valid = await verifyAdminPassword(parsed.data.password);
    if (!valid) {
      await new Promise((r) => setTimeout(r, 350));
      metric("admin.auth_attempt", 1, { outcome: "denied" });
      return NextResponse.json({ error: "Şifre hatalı" }, { status: 401 });
    }

    const token = signSessionToken();
    const response = NextResponse.json({ ok: true });
    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    metric("admin.auth_attempt", 1, { outcome: "success" });
    return response;
  } catch (err) {
    console.error("[api/admin/auth] POST failed:", err);
    metric("admin.auth_attempt", 1, { outcome: "error" });
    return NextResponse.json({ error: "Giriş doğrulanamadı" }, { status: 500 });
  } finally {
    metric("admin.auth_duration_ms", performance.now() - startedAt);
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const parsed = changePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Geçersiz şifre" }, { status: 400 });
    }
    const ok = await verifyAdminPassword(parsed.data.currentPassword);
    if (!ok) {
      return NextResponse.json({ error: "Mevcut şifre hatalı" }, { status: 401 });
    }
    const result = await updateAdminPassword(parsed.data.newPassword);
    return NextResponse.json({
      ok: true,
      persistedToDb: result.persistedToDb,
      hint: result.persistedToDb
        ? "Şifre veritabanında güncellendi."
        : "Yerel mod: kalıcı olması için ADMIN_PASSWORD_HASH env değerini güncelleyin.",
    });
  } catch (err) {
    console.error("[api/admin/auth] PATCH failed:", err);
    return NextResponse.json({ error: "Şifre güncellenemedi" }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}