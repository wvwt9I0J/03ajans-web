"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Loader2, Lock } from "lucide-react";

export function AdminLoginGate({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Giriş başarısız");
        setLoading(false);
        return;
      }
      setPassword("");
      onSuccess();
    } catch {
      setError("Sunucuya bağlanılamadı");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#070709] text-[#f4f3ef] flex flex-col items-center justify-center p-5">
      <div className="w-full max-w-md rounded-2xl border border-white/12 bg-[#0f0f13] p-8 space-y-8">
        <div className="flex items-center justify-between">
          <Image
            src="/media/images/weblogo.webp"
            alt="03Ajans"
            width={140}
            height={28}
            className="h-6 w-auto object-contain"
          />
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#a1a1aa] px-2.5 py-1 rounded bg-white/[0.04] border border-white/10">
            <Lock className="w-3 h-3 text-[#cc1d1d]" />
            STUDIO GATE
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-2xl font-semibold tracking-[-0.02em]">
            Yönetim Stüdyosu Girişi
          </h1>
          <p className="text-sm text-[#a1a1aa]">
            Portfolyo medya editörüne erişmek için yönetici şifresini girin.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="admin-pw" className="block text-xs font-medium text-[#a1a1aa] mb-2">
              Yönetici Şifresi
            </label>
            <div className="relative">
              <input
                id="admin-pw"
                type={showPw ? "text" : "password"}
                required
                autoFocus
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full h-11 pl-3.5 pr-11 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#f4f3ef] focus:outline-none focus:border-[#f4f3ef]/50"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? "Şifreyi gizle" : "Şifreyi göster"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#9898a0] hover:text-white cursor-pointer"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error ? (
            <p className="text-sm text-[#f87171]" role="alert">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 rounded-lg bg-[#f4f3ef] text-[#070709] text-sm font-medium hover:bg-white transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            <span>{loading ? "Doğrulanıyor" : "Stüdyoyu Aç"}</span>
          </button>
        </form>

        <div className="pt-4 border-t border-white/8 flex items-center justify-between text-xs text-[#6c6c75]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[#a1a1aa] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Siteye Dön</span>
          </Link>
          <span className="font-mono">SCRYPT + HTTPONLY</span>
        </div>
      </div>
    </div>
  );
}