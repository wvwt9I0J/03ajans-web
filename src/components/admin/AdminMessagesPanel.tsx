"use client";

import { useEffect, useState } from "react";
import { Check, KeyRound, Mail, MessageCircle, Save, Trash2 } from "lucide-react";
import type { ContactMessageItem } from "@/lib/types";

export function AdminMessagesPanel({
  messages,
  onRefresh,
}: {
  messages: ContactMessageItem[];
  onRefresh: () => void;
}) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwStatus, setPwStatus] = useState<string>("");

  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [waStatus, setWaStatus] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.whatsappNumber !== undefined) {
          setWhatsappNumber(String(data.whatsappNumber));
        }
      })
      .catch(() => {});
  }, []);

  async function saveWhatsApp(e: React.FormEvent) {
    e.preventDefault();
    setWaStatus("Kaydediliyor...");
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ whatsappNumber }),
      });
      const data = await res.json();
      if (!res.ok) {
        setWaStatus(data.error ?? "Kaydedilemedi");
        return;
      }
      setWhatsappNumber(data.whatsappNumber ?? "");
      setWaStatus(
        data.whatsappNumber
          ? `Kaydedildi: +${data.whatsappNumber} (İletişim formu bu numaraya gider)`
          : "WhatsApp numarası temizlendi"
      );
    } catch {
      setWaStatus("Bağlantı hatası");
    }
  }

  async function toggleRead(msg: ContactMessageItem) {
    await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: msg.id, isRead: !msg.isRead }),
    });
    onRefresh();
  }

  async function removeMessage(id: string) {
    await fetch(`/api/admin/messages?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    onRefresh();
  }

  async function updatePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwStatus("Güncelleniyor...");
    const res = await fetch("/api/admin/auth", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setPwStatus(data.error ?? "Güncellenemedi");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setPwStatus(data.hint ?? "Şifre güncellendi");
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">
            Gelen İletişim Mesajları ({messages.length})
          </h2>
        </div>

        {messages.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#121216] p-10 text-center text-sm text-[#9898a0]">
            Henüz iletişim formu mesajı yok.
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`rounded-xl border p-5 space-y-3 ${
                  m.isRead
                    ? "border-white/8 bg-[#101014]"
                    : "border-[#cc1d1d]/45 bg-[#151216]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      {!m.isRead ? <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" /> : null}
                      <span className="font-medium text-sm text-[#f4f3ef]">{m.name}</span>
                      {m.company ? (
                        <span className="text-xs text-[#9898a0]">· {m.company}</span>
                      ) : null}
                    </div>
                    <p className="text-xs text-[#a1a1aa] font-mono mt-0.5">
                      {m.email} {m.phone ? `· ${m.phone}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${m.email}?subject=03Ajans%20Proje%20Yan%C4%B1t%C4%B1`}
                      className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-white/12 text-xs text-[#f4f3ef] hover:bg-white/10"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Yanıtla
                    </a>
                    <button
                      type="button"
                      onClick={() => toggleRead(m)}
                      className="inline-flex items-center gap-1 h-8 px-2.5 rounded-md border border-white/12 text-xs text-[#a1a1aa] hover:text-white cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      {m.isRead ? "Okunmadı" : "Okundu"}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeMessage(m.id)}
                      aria-label="Mesajı sil"
                      className="h-8 w-8 rounded-md border border-white/12 flex items-center justify-center text-[#9898a0] hover:text-[#f87171] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                {m.service ? (
                  <span className="inline-block text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.05] text-[#d4d4d8]">
                    {m.service}
                  </span>
                ) : null}
                <p className="text-sm text-[#d4d4d8] whitespace-pre-wrap leading-relaxed">
                  {m.message}
                </p>
                <p className="text-[11px] font-mono text-[#6c6c75]">
                  {new Date(m.createdAt).toLocaleString("tr-TR")}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="lg:col-span-4 space-y-6">
        {/* WhatsApp Direct Routing Configuration */}
        <div className="rounded-xl border border-white/10 bg-[#121216] p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium">
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>İletişim Formu WhatsApp Hattı</span>
          </div>
          <p className="text-xs text-[#9898a0] leading-relaxed">
            İletişim formu gönderildiğinde bilgiler doğrudan bu WhatsApp numarasına hazır mesaj
            olarak aktarılır (örn. <span className="font-mono text-[#d4d4d8]">0555 123 45 67</span>{" "}
            veya <span className="font-mono text-[#d4d4d8]">905551234567</span>).
          </p>
          <form onSubmit={saveWhatsApp} className="space-y-3">
            <input
              type="tel"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="905xxxxxxxxx"
              className="w-full h-10 px-3 rounded-lg bg-[#09090c] border border-white/12 text-xs font-mono text-white"
            />
            <button
              type="submit"
              className="w-full h-10 rounded-lg bg-[#25D366] text-[#070709] text-xs font-semibold hover:bg-[#2ee573] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>WhatsApp Numarasını Kaydet</span>
            </button>
            {waStatus ? <p className="text-xs text-[#d4d4d8]">{waStatus}</p> : null}
          </form>
        </div>

        {/* Admin Password Security */}
        <div className="rounded-xl border border-white/10 bg-[#121216] p-6 space-y-5">
          <div className="flex items-center gap-2 text-sm font-medium">
            <KeyRound className="w-4 h-4 text-[#cc1d1d]" />
            <span>Yönetici Şifresini Güncelle</span>
          </div>
          <p className="text-xs text-[#9898a0] leading-relaxed">
            Şifre kaynak kodda tutulmaz; salted scrypt hash olarak veritabanı ve ortam değişkeninde
            saklanır.
          </p>
          <form onSubmit={updatePassword} className="space-y-3">
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Mevcut şifre"
              className="w-full h-10 px-3 rounded-lg bg-[#09090c] border border-white/12 text-xs text-white"
            />
            <input
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Yeni şifre (en az 8 karakter)"
              className="w-full h-10 px-3 rounded-lg bg-[#09090c] border border-white/12 text-xs text-white"
            />
            <button
              type="submit"
              className="w-full h-10 rounded-lg bg-[#f4f3ef] text-[#070709] text-xs font-medium hover:bg-white cursor-pointer"
            >
              Şifreyi Güncelle
            </button>
            {pwStatus ? <p className="text-xs text-[#d4d4d8]">{pwStatus}</p> : null}
          </form>
        </div>
      </div>
    </div>
  );
}