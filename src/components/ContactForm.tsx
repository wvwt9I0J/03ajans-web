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
      <div className="rounded-xl border border-white/12 bg-[#0f0f13] p-8 space-y-4">
        <div className="flex items-center gap-3 text-[#f4f3ef]">
          <CheckCircle2 className="w-5 h-5 text-[#cc1d1d]" strokeWidth={1.75} />
          <h3 className="font-display text-xl font-medium">Mesajınız stüdyomuza ulaştı</h3>
        </div>
        <p className="text-sm text-[#a1a1aa] leading-relaxed">
          Proje detaylarınız kaydedildi. Ekibimiz inceleyip en kısa sürede e-posta üzerinden dönüş yapacaktır.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-sm font-medium text-[#f4f3ef] underline underline-offset-4 hover:text-[#cc1d1d] transition-colors"
        >
          Yeni mesaj gönder
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cf-name" className="block text-xs font-medium text-[#a1a1aa] mb-2">
            Ad Soyad
          </label>
          <input
            id="cf-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Adınız ve soyadınız"
            className="w-full h-11 px-3.5 rounded-lg bg-[#0f0f13] border border-white/12 text-sm text-[#f4f3ef] placeholder:text-[#6c6c75] focus:outline-none focus:border-[#f4f3ef]/45 transition-colors"
          />
        </div>
        <div>
          <label htmlFor="cf-email" className="block text-xs font-medium text-[#a1a1aa] mb-2">
            E-posta
          </label>
          <input
            id="cf-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ad@firma.com"
            className="w-full h-11 px-3.5 rounded-lg bg-[#0f0f13] border border-white/12 text-sm text-[#f4f3ef] placeholder:text-[#6c6c75] focus:outline-none focus:border-[#f4f3ef]/45 transition-colors"
          />
        </div>
      </div>

      {!compact ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cf-company" className="block text-xs font-medium text-[#a1a1aa] mb-2">
              Marka / Firma (Opsiyonel)
            </label>
            <input
              id="cf-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Firma adınız"
              className="w-full h-11 px-3.5 rounded-lg bg-[#0f0f13] border border-white/12 text-sm text-[#f4f3ef] placeholder:text-[#6c6c75] focus:outline-none focus:border-[#f4f3ef]/45 transition-colors"
            />
          </div>
          <div>
            <label htmlFor="cf-phone" className="block text-xs font-medium text-[#a1a1aa] mb-2">
              Telefon (Opsiyonel)
            </label>
            <input
              id="cf-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+90 5xx xxx xx xx"
              className="w-full h-11 px-3.5 rounded-lg bg-[#0f0f13] border border-white/12 text-sm text-[#f4f3ef] placeholder:text-[#6c6c75] focus:outline-none focus:border-[#f4f3ef]/45 transition-colors"
            />
          </div>
        </div>
      ) : null}

      <div>
        <label htmlFor="cf-service" className="block text-xs font-medium text-[#a1a1aa] mb-2">
          İlgilendiğiniz Alan
        </label>
        <select
          id="cf-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full h-11 px-3.5 rounded-lg bg-[#0f0f13] border border-white/12 text-sm text-[#f4f3ef] focus:outline-none focus:border-[#f4f3ef]/45 transition-colors"
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt} className="bg-[#0f0f13]">
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="cf-message" className="block text-xs font-medium text-[#a1a1aa] mb-2">
          Proje Özeti
        </label>
        <textarea
          id="cf-message"
          rows={compact ? 4 : 5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Hedefleriniz, çekim veya tasarım ihtiyacınız ve zaman planınızdan kısaca bahsedin"
          className="w-full p-3.5 rounded-lg bg-[#0f0f13] border border-white/12 text-sm text-[#f4f3ef] placeholder:text-[#6c6c75] focus:outline-none focus:border-[#f4f3ef]/45 transition-colors resize-y"
        />
      </div>

      {status === "error" ? (
        <p className="text-sm text-[#f87171]" role="alert">
          {errorText}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-[#f4f3ef] text-[#070709] text-sm font-medium transition-colors duration-200 hover:bg-white disabled:opacity-60 cursor-pointer"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Gönderiliyor</span>
          </>
        ) : (
          <>
            <span>Teklif ve Görüşme Talep Et</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
          </>
        )}
      </button>
    </form>
  );
}