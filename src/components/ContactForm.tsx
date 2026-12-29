"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";

const SERVICE_OPTIONS = [
  "Sosyal Medya Yönetimi",
  "Video & Fotoğraf Prodüksiyonu",
  "Kurumsal Kimlik & Marka",
  "Grafik Tasarım & Katalog",
  "Web Tasarım & Dijital Strateji",
  "Tam Kapsamlı Kreatif Ortaklık",
];

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorText("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, company, service, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorText(data.error ?? "Mesaj gönderilemedi");
        return;
      }
      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorText("Bağlantı hatası oluştu, lütfen tekrar deneyin");
    }
  }

  if (status === "success") {
    return (
      <div className="border-y border-white/15 py-10 space-y-5">
        <div className="flex items-center gap-3 text-[#f4f2ec]">
          <CheckCircle2 className="w-5 h-5 text-[#cc1d1d]" strokeWidth={1.6} />
          <h3 className="font-display text-2xl font-semibold">Mesajınız stüdyomuza ulaştı</h3>
        </div>
        <p className="text-sm text-[#a8a6a0] leading-relaxed max-w-lg">
          Proje detaylarınız kaydedildi. Ekibimiz inceleyip en kısa sürede e-posta üzerinden dönüş
          yapacaktır.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="editorial-link text-xs tracking-[0.18em] uppercase text-[#f4f2ec] cursor-pointer"
        >
          <span>Yeni mesaj gönder</span>
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full py-3 bg-transparent border-b border-white/18 text-[15px] text-[#f4f2ec] placeholder:text-[#6f6d68] focus:outline-none focus:border-[#cc1d1d] transition-colors";
  const labelClass =
    "block text-[11px] tracking-[0.2em] uppercase text-[#8a8882] mb-1.5";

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

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          data-magnetic="0.18"
          data-cursor-label="Gönder"
          className="inline-flex items-center justify-center gap-3 h-13 px-8 bg-[#f4f2ec] text-[#060608] text-xs tracking-[0.18em] uppercase font-semibold transition-colors duration-300 hover:bg-white disabled:opacity-60 cursor-pointer"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Gönderiliyor</span>
            </>
          ) : (
            <>
              <span>Görüşme Talep Et</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}