"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { AdminLoginGate } from "./AdminLoginGate";
import { AdminNleStudio } from "./AdminNleStudio";

export function AdminEntryClient() {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [storageMode, setStorageMode] = useState<"postgres" | "local-dev">("local-dev");
  const [blobConfigured, setBlobConfigured] = useState(false);

  const checkAuth = useCallback(async () => {
    setChecking(true);
    try {
      const res = await fetch("/api/admin/auth", { cache: "no-store" });
      const data = await res.json();
      setAuthenticated(Boolean(data.authenticated));
      setStorageMode(data.storageMode === "postgres" ? "postgres" : "local-dev");
      setBlobConfigured(Boolean(data.blobConfigured));
    } catch {
      setAuthenticated(false);
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (checking) {
    return (
      <div className="min-h-screen bg-[#070709] text-[#f4f3ef] flex items-center justify-center gap-3 text-sm font-mono">
        <Loader2 className="w-4 h-4 animate-spin text-[#cc1d1d]" />
        <span>STÜDYO OTURUMU DOĞRULANIYOR...</span>
      </div>
    );
  }

  if (!authenticated) {
    return <AdminLoginGate onSuccess={checkAuth} />;
  }

  return (
    <AdminNleStudio
      storageMode={storageMode}
      blobConfigured={blobConfigured}
      onLogout={async () => {
        await fetch("/api/admin/auth", { method: "DELETE" });
        setAuthenticated(false);
      }}
    />
  );
}