import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gizlilik Politikası ve Kullanım Koşulları",
  description:
    "03Ajans gizlilik politikası, KVKK aydınlatma metni, telif hakları ve web sitesi kullanım koşulları.",
};

const SECTIONS = [
  {
    title: "03Ajans Kullanım Şartları ve Koşulları",
    body: '03Ajans, web sitesini (03ajans.com) ve bilgilendirme kanallarını bilgilendirme amacıyla sunmaktadır. Web Sitesi’ne erişerek, zaman zaman güncellenebilecek bu Şartlar ve Koşullar’a bağlı kalmayı kabul etmiş olursunuz.',
  },
  {
    title: "İçerik Koruması ve Telif Hakları",
    body: "Görseller, metinler, videolar ve yazılımlar dahil olmak üzere Web Sitesi’nde yer alan tüm içerikler telif hakkı yasalarıyla korunmaktadır. 03Ajans, içeriğine ilişkin tüm haklarını saklı tutar. Önceden yazılı izin alınmaksızın içeriklerin ticari amaçlarla çoğaltılması veya kullanılması yasaktır. İzin talepleriniz için info@03ajans.com üzerinden iletişime geçebilirsiniz.",
  },
  {
    title: "Marka ve İsim Kullanımı",
    body: "03Ajans ismi, logosu ve markaya ait tüm kurumsal kimlik unsurları 03Ajans’ın mülkiyetindedir. Açık yazılı izin olmaksızın hiçbir mecrada kullanılamaz.",
  },
  {
    title: "Gizlilik Politikası ve KVKK Uyumu",
    body: "03Ajans, kullanıcı gizliliğini korumayı taahhüt eder ve geçerli veri koruma yasalarına (6698 sayılı KVKK dahil) tam uyum sağlar. İletişim formları üzerinden iletilen ad, e-posta ve proje bilgileri yalnızca teklif ve geri dönüş süreçlerini yürütmek amacıyla işlenir.",
  },
  {
    title: "Sorumluluk Reddi ve Uygulanacak Hukuk",
    body: "Web Sitesi olduğu gibi sunulmaktadır. Bu Şartlar ve Koşullar Türkiye Cumhuriyeti Kanunlarına tabidir; uyuşmazlıklarda Türk Mahkemeleri ve İcra Daireleri yetkilidir.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 pb-24 bg-[#070709] text-[#f4f3ef]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="space-y-3 border-b border-white/10 pb-8">
          <p className="font-mono text-xs text-[#a1a1aa]">GÜNCELLEME · 2026</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em]">
            Gizlilik Politikası ve Kullanım Koşulları
          </h1>
        </div>

        <div className="space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.title} className="space-y-3">
              <h2 className="font-display text-xl font-medium text-[#f4f3ef]">{s.title}</h2>
              <p className="text-[15px] text-[#a1a1aa] leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>

        <p className="pt-8 border-t border-white/10 text-sm text-[#9898a0]">
          Sorularınız için:{" "}
          <a href="mailto:info@03ajans.com" className="text-[#f4f3ef] underline underline-offset-4">
            info@03ajans.com
          </a>
        </p>
      </div>
    </div>
  );
}