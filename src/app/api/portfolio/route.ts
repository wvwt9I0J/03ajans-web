import { NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import { listPortfolioTopics } from "@/lib/repository";

export async function GET() {
  const startedAt = performance.now();
  try {
    const topics = await listPortfolioTopics({ includeUnpublished: false });
    metric("portfolio.topics_listed", 1, { outcome: "success" });
    return NextResponse.json({ topics });
  } catch (err) {
    console.error("[api/portfolio] GET failed:", err);
    metric("portfolio.topics_listed", 1, { outcome: "error" });
    return NextResponse.json({ error: "Portfolyo yüklenemedi" }, { status: 500 });
  } finally {
    metric("portfolio.list_duration_ms", performance.now() - startedAt);
  }
}