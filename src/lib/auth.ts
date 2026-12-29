import crypto from "node:crypto";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { ensureDatabaseSchema, getDb, hasDatabaseUrl } from "@/db";
import { adminCredentials } from "@/db/schema";

export const SESSION_COOKIE_NAME = "ajans03_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (secret && secret.length >= 24) {
    return secret;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("ADMIN_SESSION_SECRET must be set in production");
  }
  return "dev-only-03ajans-session-secret-change-in-env";
}

export function hashPassword(plain: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(plain, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyScryptHash(plain: string, stored: string): boolean {
  const parts = stored.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }
  const [, salt, hexKey] = parts;
  const expected = Buffer.from(hexKey, "hex");
  const actual = crypto.scryptSync(plain, salt, expected.length);
  if (expected.length !== actual.length) {
    return false;
  }
  return crypto.timingSafeEqual(expected, actual);
}

async function getStoredAdminHash(): Promise<string | null> {
  const envHash = process.env.ADMIN_PASSWORD_HASH?.trim() || null;

  if (hasDatabaseUrl()) {
    try {
      await ensureDatabaseSchema();
      const db = getDb();
      const rows = await db
        .select()
        .from(adminCredentials)
        .where(eq(adminCredentials.username, "admin"))
        .limit(1);

      if (rows.length > 0) {
        return rows[0].passwordHash;
      }
      if (envHash) {
        await db
          .insert(adminCredentials)
          .values({ username: "admin", passwordHash: envHash })
          .onConflictDoNothing();
        return envHash;
      }
    } catch (err) {
      console.error("[auth] DB credential lookup failed, falling back to env:", err);
    }
  }

  return envHash;
}

export async function verifyAdminPassword(plain: string): Promise<boolean> {
  const stored = await getStoredAdminHash();
  if (!stored) {
    console.error("[auth] ADMIN_PASSWORD_HASH is not configured in env or database");
    return false;
  }
  return verifyScryptHash(plain, stored);
}

export async function updateAdminPassword(newPlain: string): Promise<{ persistedToDb: boolean; newHash: string }> {
  const newHash = hashPassword(newPlain);
  if (hasDatabaseUrl()) {
    await ensureDatabaseSchema();
    const db = getDb();
    await db
      .insert(adminCredentials)
      .values({ username: "admin", passwordHash: newHash, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: adminCredentials.username,
        set: { passwordHash: newHash, updatedAt: new Date() },
      });
    return { persistedToDb: true, newHash };
  }
  return { persistedToDb: false, newHash };
}

interface SessionPayload {
  sub: "admin";
  exp: number;
  nonce: string;
}

export function signSessionToken(): string {
  const payload: SessionPayload = {
    sub: "admin",
    exp: Date.now() + SESSION_TTL_MS,
    nonce: crypto.randomBytes(12).toString("hex"),
  };
  const body = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(body)
    .digest("base64url");
  return `${body}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token || !token.includes(".")) return false;
  const [body, sig] = token.split(".");
  if (!body || !sig) return false;
  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(body)
    .digest("base64url");

  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SessionPayload;
    return parsed.sub === "admin" && typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}