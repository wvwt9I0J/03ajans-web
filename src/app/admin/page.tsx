import type { Metadata } from "next";
import { AdminEntryClient } from "@/components/admin/AdminEntryClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Stüdyo Yönetim Paneli",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminEntryClient />;
}