import { ensureDatabaseSchema, getDb, hasDatabaseUrl } from "../src/db";
import { adminCredentials } from "../src/db/schema";
import { seedDatabaseIfEmpty } from "../src/lib/repository";

async function main() {
  if (!hasDatabaseUrl()) {
    console.error("DATABASE_URL is not set. Run `vercel env pull .env.local` after connecting Neon Postgres.");
    process.exit(1);
  }
  await ensureDatabaseSchema();

  if (process.env.ADMIN_PASSWORD_HASH) {
    const db = getDb();
    await db
      .insert(adminCredentials)
      .values({
        username: "admin",
        passwordHash: process.env.ADMIN_PASSWORD_HASH.trim(),
      })
      .onConflictDoNothing();
    console.log("[seed] Admin credential ensured in Postgres.");
  }

  const count = await seedDatabaseIfEmpty();
  console.log(`[seed] Seeded ${count} portfolio topics (0 if already populated).`);
}

main().catch((err) => {
  console.error("[seed] Failed:", err);
  process.exit(1);
});