"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "Ücret politikanız nedir?",
    a: "Fiyatlarımız, size en etkili çözümü sunabilmek adına her projenin özel gereksinimlerine göre belirlenir. Müşterilerimizin ihtiyaçlarını ve hedeflerini doğru anlamak için birebir iş birliği kurmaya önem veriyoruz. Vizyonunuzu size özel bir bütçe ve yol haritasıyla hayata geçirmek için bizimle iletişime geçebilirsiniz.",
  },
  {
    q: "Hangi hizmetleri sunuyorsunuz?",
    a: "Grafik tasarım, sosyal medya içerik üretimi ve yönetimi, profesyonel fotoğraf ve video çekimi, medya prodüksiyonu, kurumsal kimlik ve basılı yayın alanlarında hizmet veriyoruz. Markanızın tüm kreatif ihtiyaçlarını tek çatı altında, hem işlevsel hem estetik standartlarda üretiyoruz.",
  },
  {
    q: "Farklı şehir ve ülkelerle çalışıyor musunuz?",
    a: "Evet. 03Ajans olarak tasarım, strateji ve dijital yönetim süreçlerimizi lokasyondan bağımsız olarak uzaktan (remote) kesintisiz yürütüyoruz. Fotoğraf ve video çekimi gibi prodüksiyon gerektiren projelerde ise ekibimizle birlikte bizzat bulunduğunuz konuma gelerek yerinde çekim gerçekleştiriyoruz.",
  },
  {
    q: "03Ajans ile çalışmaya nasıl başlayabilirsiniz?",
    a: "İletişim formunu doldurmanız veya e-posta göndermeniz yeterli. İlk adımda projenizi, hedeflerinizi ve beklentilerinizi detaylıca dinliyoruz. Ardından markanızın kimliğine tam uyumlu özel bir strateji ve prodüksiyon takvimi hazırlayarak şeffaf revizyon süreciyle teslim ediyoruz.",
  },
];

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="py-6">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-6 text-left cursor-pointer group"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#6c6c75] tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-lg sm:text-xl font-medium text-[#f4f3ef] group-hover:text-white transition-colors">
                  {item.q}
                </span>
              </div>
              <span
                className={`shrink-0 w-9 h-9 rounded-lg border border-white/12 flex items-center justify-center text-[#a1a1aa] transition-transform duration-300 ${
                  isOpen ? "rotate-45 border-[#cc1d1d] text-[#cc1d1d]" : ""
                }`}
              >
                <Plus className="w-4 h-4" strokeWidth={1.5} />
              </span>
            </button>
            {isOpen ? (
              <div className="pl-9 pr-4 pt-4 text-sm sm:text-[15px] text-[#a1a1aa] leading-relaxed max-w-3xl">
                {item.a}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}