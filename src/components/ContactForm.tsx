"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, MessageCircle } from "lucide-react";

const SERVICE_OPTIONS = [
  "Sosyal Medya Yönetimi",
  "Video & Fotoğraf Prodüksiyonu",
  "Kurumsal Kimlik & Marka",
  "Grafik Tasarım & Katalog",
  "Web Tasarım & Dijital Strateji",
  "Tam Kapsamlı Kreatif Ortaklık",
];

function buildWhatsAppUrl(
  numberDigits: string,
  fields: {
    name: string;
    email: string;
    phone: string;
    company: string;
    service: string;
    message: string;
  }
): string {
  const lines = [
    "Merhaba 03Ajans, web sitenizden yeni proje talebi gönderiyorum:",
    "",
    `*Ad Soyad:* ${fields.name.trim()}`,
    `*E-posta:* ${fields.email.trim()}`,
    fields.company.trim() ? `*Marka / Firma:* ${fields.company.trim()}` : null,
    fields.phone.trim() ? `*Telefon:* ${fields.phone.trim()}` : null,
    `*İlgilenilen Alan:* ${fields.service}`,
    "",
    "*Proje Özeti:*",
    fields.message.trim(),
  ].filter((line): line is string => line !== null);

  const encoded = encodeURIComponent(lines.join("\n"));
  const digits = numberDigits.replace(/\D+/g, "");
  return digits
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://api.whatsapp.com/send?text=${encoded}`;
}

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorText, setErrorText] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState(
    (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D+/g, "")
  );
  const [lastWaUrl, setLastWaUrl] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/contact", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.whatsappNumber) {
          setWhatsappNumber(String(data.whatsappNumber));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorText("");

    const payload = { name, email, phone, company, service, message };
    // Open tab synchronously within user click gesture so browser popup blockers never block WhatsApp
    const preOpenedTab = window.open("about:blank", "_blank");
    if (preOpenedTab) {
      try {
        preOpenedTab.opener = null;
      } catch {}
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        if (preOpenedTab && !preOpenedTab.closed) preOpenedTab.close();
        setStatus("error");
        setErrorText(data.error ?? "Mesaj gönderilemedi");
        return;
      }

      const resolvedNumber = String(data.whatsappNumber || whatsappNumber || "");
      const waUrl = buildWhatsAppUrl(resolvedNumber, payload);
      setLastWaUrl(waUrl);

      if (preOpenedTab && !preOpenedTab.closed) {
        preOpenedTab.location.href = waUrl;
      } else {
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
    } catch {
      if (preOpenedTab && !preOpenedTab.closed) preOpenedTab.close();
      setStatus("error");
      setErrorText("Bağlantı hatası oluştu, lütfen tekrar deneyin");
    }
  }

  if (status === "success") {
    return (
      <div className="border-y border-white/15 py-10 space-y-6">
        <div className="flex items-center gap-3 text-[#f4f2ec]">
          <CheckCircle2 className="w-5 h-5 text-[#cc1d1d]" strokeWidth={1.6} />
          <h3 className="font-display text-2xl font-semibold">
            Bilgileriniz WhatsApp’a hazırlandı
          </h3>
        </div>
        <p className="text-sm text-[#a8a6a0] leading-relaxed max-w-lg">
          Proje talebiniz stüdyomuza kaydedildi ve WhatsApp mesaj ekranına aktarıldı. Pencere
          otomatik açılmadıysa aşağıdaki düğmeyle doğrudan gönderebilirsiniz.
        </p>
        <div className="flex flex-wrap items-center gap-6">
          {lastWaUrl ? (
            <a
              href={lastWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 h-12 px-7 bg-[#25D366] text-[#060608] text-xs tracking-[0.16em] uppercase font-semibold hover:bg-[#2ee573] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp’ta Gönder</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="editorial-link text-xs tracking-[0.18em] uppercase text-[#f4f2ec] cursor-pointer"
          >
            <span>Yeni mesaj oluştur</span>
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full py-3 bg-transparent border-b border-white/18 text-[15px] text-[#f4f2ec] placeholder:text-[#6f6d68] focus:outline-none focus:border-[#cc1d1d] transition-colors";
  const labelClass = "block text-[11px] tracking-[0.2em] uppercase text-[#8a8882] mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <div>
          <label htmlFor="cf-name" className={labelClass}>
            Ad Soyad
          </label>
          <input
            id="cf-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Adınız ve soyadınız"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="cf-email" className={labelClass}>
            E-posta
          </label>
          <input
            id="cf-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ad@firma.com"
            className={inputClass}
          />
        </div>
      </div>

      {!compact ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
          <div>
            <label htmlFor="cf-company" className={labelClass}>
              Marka / Firma
            </label>
            <input
              id="cf-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Firma adınız (opsiyonel)"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="cf-phone" className={labelClass}>
              Telefon
            </label>
            <input
              id="cf-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+90 5xx xxx xx xx (opsiyonel)"
              className={inputClass}
            />
          </div>
        </div>
      ) : null}

      <div>
        <label htmlFor="cf-service" className={labelClass}>
          İlgilendiğiniz Alan
        </label>
        <select
          id="cf-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={`${inputClass} cursor-pointer`}
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt} className="bg-[#0c0c10] text-[#f4f2ec]">
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="cf-message" className={labelClass}>
          Proje Özeti
        </label>
        <textarea
          id="cf-message"
          rows={compact ? 3 : 4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Hedefleriniz, çekim veya tasarım ihtiyacınız ve zaman planınızdan kısaca bahsedin"
          className={`${inputClass} resize-y`}
        />
      </div>

      {status === "error" ? (
        <p className="text-sm text-[#f87171]" role="alert">
          {errorText}
        </p>
      ) : null}

      <div className="pt-2 flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status === "submitting"}
          data-magnetic="0.18"
          data-cursor-label="WhatsApp"
          className="inline-flex items-center justify-center gap-3 h-13 px-8 bg-[#f4f2ec] text-[#060608] text-xs tracking-[0.18em] uppercase font-semibold transition-colors duration-300 hover:bg-white disabled:opacity-60 cursor-pointer"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>WhatsApp’a Aktarılıyor</span>
            </>
          ) : (
            <>
              <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
              <span>WhatsApp ile Gönder</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
            </>
          )}
        </button>
        <span className="font-serif italic text-sm text-[#8a8882]">
          Form bilgileri doğrudan WhatsApp sohbetine aktarılır.
        </span>
      </div>
    </form>
  );
}