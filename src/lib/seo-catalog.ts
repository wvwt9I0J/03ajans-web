export interface SeoPageEntry {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  lead: string;
  highlights: string[];
  deliverables: string[];
  heroMediaId: string;
}

export const SERVICE_ENTRIES: SeoPageEntry[] = [
  {
    slug: "sosyal-medya-yonetimi",
    title: "Sosyal Medya Yönetimi",
    shortTitle: "Sosyal Medya",
    metaTitle: "Afyon Sosyal Medya Yönetimi ve Stratejik Planlama | 03Ajans",
    metaDescription:
      "03Ajans ile hedef kitlenizle güçlü bağ kuran, etkileşimi yüksek sosyal medya içerik üretimi, çekim ve stratejik hesap yönetimi.",
    headline: "Algoritma gürültüsünde net bir marka dili.",
    lead: "İçerik takviminden saha çekimine, kurgu ritminden aylık performans raporuna kadar markanızın sosyal medya ekosistemini uçtan uca yönetiyoruz.",
    highlights: [
      "Markaya özel aylık yayın ve içerik mimarisi",
      "Dikey Reels/Shorts formatında saha prodüksiyonu",
      "Topluluk dili, görsel grid tutarlılığı ve raporlama",
    ],
    deliverables: [
      "Aylık içerik stratejisi ve çekim planı",
      "Reels ve kısa video kurgu-montaj",
      "Görsel tasarım serileri ve hikâye şablonları",
      "Meta & dijital reklam kreatif desteği",
    ],
    heroMediaId: "ana-2",
  },
  {
    slug: "icerik-uretimi",
    title: "İçerik Üretimi ve Metin Yazarlığı",
    shortTitle: "İçerik Üretimi",
    metaTitle: "İçerik Üretimi ve Marka Metin Yazarlığı | 03Ajans",
    metaDescription:
      "Markanızın ses tonunu kuran kampanya senaryoları, reklam metinleri, kurumsal katalog içerikleri ve dijital anlatım dili.",
    headline: "Her kareye yön veren keskin senaryolar.",
    lead: "Görsel gücü doğru sözcükle birleştiriyoruz. Video senaryolarından web metinlerine, marka manifestolarından kampanya sloganlarına kadar bütünlüklü içerik üretiyoruz.",
    highlights: [
      "Reels, tanıtım filmi ve reklam senaryo yazımı",
      "SEO uyumlu web sitesi ve katalog metinleri",
      "Marka ses tonu (Tone of Voice) rehberliği",
    ],
    deliverables: [
      "Kampanya konsept ve senaryo dosyaları",
      "Kurumsal web ve katalog metinleri",
      "Sosyal medya mikro-metin kütüphanesi",
      "Çift dilli (TR / EN) ihracat sunum içerikleri",
    ],
    heroMediaId: "ana1",
  },
  {
    slug: "produksiyon-video-fotograf-cekim",
    title: "Profesyonel Fotoğraf ve Video Çekimi",
    shortTitle: "Prodüksiyon & Çekim",
    metaTitle: "Afyon Profesyonel Video Çekimi ve Tanıtım Filmi Prodüksiyonu | 03Ajans",
    metaDescription:
      "03Ajans saha prodüksiyon ekibiyle yüksek çözünürlüklü tanıtım filmi, ürün fotoğrafçılığı, Reels çekimi ve kurgu-renk düzenleme.",
    headline: "Masabaşı değil, sahada kurulan gerçek prodüksiyon.",
    lead: "Ekibimizle bizzat bulunduğunuz lokasyona geliyor; sinematik ışık, kamera hareketi, ses tasarımı ve renk düzenlemeyle markanızın ölçeğini ekrana taşıyoruz.",
    highlights: [
      "Türkiye geneli ve uluslararası yerinde çekim",
      "4K yüksek bitrate çekim, kurgu ve color grading",
      "Ürün, mimari, sanayi ve konaklama çekimleri",
    ],
    deliverables: [
      "Kurumsal tanıtım filmi ve fabrika/tesis çekimi",
      "Dikey sosyal medya Reels prodüksiyon paketleri",
      "Stüdyo ve dış mekân ürün fotoğrafçılığı",
      "Hava çekimi, ses miksajı ve renk düzenleme",
    ],
    heroMediaId: "ana-3",
  },
  {
    slug: "grafik-tasarim",
    title: "Grafik Tasarım ve Görsel Kimlik",
    shortTitle: "Grafik Tasarım",
    metaTitle: "Afyon Grafik Tasarım ve Görsel Kimlik Çözümleri | 03Ajans",
    metaDescription:
      "Markanızın kimliğini öne çıkaran afiş, katalog, ambalaj, dijital kampanya görselleri ve basılı yayın tasarımları.",
    headline: "İlk bakışta ayırt edilen görsel disiplin.",
    lead: "Tipografiden baskı tekniğine, ambalajdan dijital kampanya sistemlerine kadar her yüzeyde tutarlı, yüksek kontrastlı ve akılda kalıcı tasarımlar kurguluyoruz.",
    highlights: [
      "Basılı katalog, dergi ve kurumsal sunum tasarımı",
      "Ambalaj, etiket ve fuar stand görselleri",
      "Kampanya key-visual ve dijital tasarım sistemleri",
    ],
    deliverables: [
      "Baskıya hazır yüksek çözünürlüklü kataloglar",
      "Ambalaj ve ürün sunum tasarımları",
      "Fuar, billboard ve açık hava grafikleri",
      "Sosyal medya tasarım dil kılavuzu",
    ],
    heroMediaId: "ana-4",
  },
  {
    slug: "kurumsal-kimlik-web-tasarim",
    title: "Kurumsal Kimlik ve Web Tasarım",
    shortTitle: "Kurumsal Kimlik & Web",
    metaTitle: "Kurumsal Kimlik ve Modern Web Tasarım | 03Ajans",
    metaDescription:
      "Logo tasarımından kurumsal kimlik kılavuzuna, yüksek hızlı modern web arayüzlerinden SEO mimarisine kadar uçtan uca marka inşası.",
    headline: "Logodan web deneyimine tek parça marka mimarisi.",
    lead: "Markanızı yalnızca güzel görünmesi için değil, yıllarca ölçeklenebilir bir sistem olarak çalışması için tasarlıyoruz.",
    highlights: [
      "Özgün logo, tipografi ve renk sistemi tasarımı",
      "Yüksek hızlı, SEO odaklı modern web geliştirme",
      "Tüm basılı ve dijital temas noktalarında bütünlük",
    ],
    deliverables: [
      "Kurumsal kimlik kılavuzu (Brandbook)",
      "Kartvizit, antetli, tabela ve araç giydirme",
      "Hızlı, mobil uyumlu kurumsal web sitesi",
      "Teknik SEO ve arama motoru altyapısı",
    ],
    heroMediaId: "ana1",
  },
  {
    slug: "sektorel-pazarlama",
    title: "Sektörel Pazarlama Stratejisi",
    shortTitle: "Sektörel Pazarlama",
    metaTitle: "Sektörel Dijital Pazarlama — Termal Otel, Mermer & Sanayi | 03Ajans",
    metaDescription:
      "Afyonkarahisar ve Türkiye genelinde termal turizm, mermer-madencilik, sağlık klinikleri ve üretim sanayisi için sektöre özel pazarlama.",
    headline: "Her sektörün alıcısı farklı karar verir.",
    lead: "B2B sanayi ihracatından klinik randevu hunilerine, termal otel rezervasyonundan D2C e-ticarete kadar sektör dinamiklerine göre özelleşmiş kreatif stratejiler kuruyoruz.",
    highlights: [
      "Sektöre özgü hedef kitle ve rakip konumlandırması",
      "Yerel + global (remote) kesintisiz operasyon",
      "Kreatif prodüksiyon destekli performans kampanyaları",
    ],
    deliverables: [
      "Sektörel rakip ve konumlandırma analizi",
      "B2B / B2C kampanya kreatif setleri",
      "Çok dilli ihracat ve turizm iletişim materyalleri",
      "Sürekli iyileştirme ve içerik optimizasyonu",
    ],
    heroMediaId: "ana-5",
  },
];

export const SECTOR_ENTRIES: SeoPageEntry[] = [
  {
    slug: "saglik-klinik-psikolog-diyetisyen",
    title: "Sağlık & Klinik Sektörü",
    shortTitle: "Sağlık & Klinik",
    metaTitle: "Klinik, Psikolog ve Diyetisyenler İçin Dijital Pazarlama | 03Ajans",
    metaDescription:
      "Diş klinikleri, psikologlar, diyetisyenler ve sağlık merkezleri için etik kurallara uygun video prodüksiyon, sosyal medya ve marka kimliği.",
    headline: "Güven inşa eden sade ve etik sağlık iletişimi.",
    lead: "Emin Psikoloji, Psikolog Nida Bakar ve Lotus Dental gibi sağlık markalarında olduğu gibi; danışan güvenini ön planda tutan yalın görsel dil ve düzenli video içerikleri üretiyoruz.",
    highlights: [
      "Sağlık mevzuatına uyumlu bilgilendirici video serileri",
      "Klinik içi profesyonel çekim ve hekim/uzman anlatımı",
      "Kurumsal kimlik, basılı materyal ve web deneyimi",
    ],
    deliverables: [
      "Uzman soru-cevap Reels prodüksiyonları",
      "Klinik tanıtım ve mekân fotoğrafçılığı",
      "Kurumsal kimlik, broşür ve randevu odaklı web",
    ],
    heroMediaId: "ana-2",
  },
  {
    slug: "e-ticaret-global-d2c",
    title: "E-Ticaret & Global D2C Markalar",
    shortTitle: "E-Ticaret & D2C",
    metaTitle: "E-Ticaret ve Global D2C Markalar İçin Kreatif Prodüksiyon | 03Ajans",
    metaDescription:
      "Dönüşüm odaklı ürün video ve fotoğraf çekimleri, reklam kreatifleri ve sosyal medya yönetimi ile e-ticaret markanızı ölçekleyin.",
    headline: "Ürünü saniyeler içinde arzulatan reklam kreatifleri.",
    lead: "Kaydırmayı durduran ilk 3 saniye kancaları, yüksek çözünürlüklü ürün görselleri ve net marka hikâyesiyle D2C satış huninizi güçlendiriyoruz.",
    highlights: [
      "Performans reklamlarına özel kısa video varyasyonları",
      "Stüdyo ve yaşam tarzı ürün fotoğrafçılığı",
      "Global pazarlara uyumlu görsel ve metin uyarlaması",
    ],
    deliverables: [
      "Meta & TikTok reklam video paketleri",
      "E-ticaret ürün katalog ve lookbook çekimleri",
      "Marka ambalaj ve kutu açılım deneyimi tasarımı",
    ],
    heroMediaId: "ana-3",
  },
  {
    slug: "cicekci-organizasyon-etkinlik",
    title: "Çiçekçilik, Organizasyon & Etkinlik",
    shortTitle: "Çiçekçilik & Organizasyon",
    metaTitle: "Çiçekçi ve Organizasyon Firmaları İçin Sosyal Medya & Prodüksiyon | 03Ajans",
    metaDescription:
      "Estetik Reels çekimleri, sezonluk kampanya kurguları ve marka konumlandırması ile çiçekçilik ve etkinlik markalarını öne çıkarıyoruz.",
    headline: "Detayı ve atmosferi hissettiren estetik kadrajlar.",
    lead: "Karat Flowers projelerinde olduğu gibi; renk, doku ve özel gün duygusunu yüksek estetikle aktaran video ve görsel seriler üretiyoruz.",
    highlights: [
      "Özel gün ve sezon kampanyaları için önceden planlı prodüksiyon",
      "Yakın plan doku ve atmosfer odaklı Reels kurgusu",
      "Hızlı sipariş ve marka bilinirliği artıran sosyal medya dili",
    ],
    deliverables: [
      "Atölye ve etkinlik saha video çekimleri",
      "Sezonluk kampanya görsel kimlikleri",
      "Düzenli sosyal medya yönetimi ve içerik akışı",
    ],
    heroMediaId: "ana-2",
  },
  {
    slug: "turizm-termal-otel-konaklama",
    title: "Turizm, Termal Otel & Konaklama",
    shortTitle: "Turizm & Termal Otel",
    metaTitle: "Termal Otel, Butik Otel ve Turizm Sektörü Prodüksiyon & Pazarlama | 03Ajans",
    metaDescription:
      "Afyon termal otelleri, Bodrum butik otelleri ve konaklama tesisleri için sinematik tanıtım filmi, mimari fotoğrafçılık ve dijital strateji.",
    headline: "Misafiri rezervasyondan önce atmosferinize davet edin.",
    lead: "Mia Hill Bodrum ve The La Perla çalışmalarımızdaki gibi; mekânın ışığını, mimarisini ve konaklama deneyimini üst segment görsel dille sunuyoruz.",
    highlights: [
      "Mimari, spa/termal ve gastronomi odaklı tesis prodüksiyonu",
      "Yüksek sezon öncesi çok dilli dijital kampanya kreatifleri",
      "Direkt rezervasyonu destekleyen marka sunumu",
    ],
    deliverables: [
      "Otel tanıtım filmi ve deneyim Reels serisi",
      "Oda, ortak alan ve gastronomi fotoğraf çekimi",
      "Sosyal medya yönetimi ve sezonluk katalog tasarımı",
    ],
    heroMediaId: "ana-4",
  },
  {
    slug: "mermer-madencilik-agir-sanayi-ihracat",
    title: "Madencilik, Mermer & Ağır Sanayi",
    shortTitle: "Mermer & Ağır Sanayi",
    metaTitle: "Mermer, Madencilik ve Ağır Sanayi B2B İhracat Pazarlaması | 03Ajans",
    metaDescription:
      "Afyon mermer ocakları, döküm, metal işleme ve ağır sanayi üreticileri için uluslararası fuar ve B2B ihracat odaklı prodüksiyon ve katalog.",
    headline: "Üretim gücünüzü global alıcıya net bir ölçekle gösterin.",
    lead: "Bozbay Döküm, Anadolu Kesici Takımlar, Metalsan, Anka Alüminyum ve Demak Havacılık gibi üretim markalarıyla sahadayız; fabrika ve ocak gücünü uluslararası standartta belgeliyoruz.",
    highlights: [
      "Fabrika, üretim hattı ve maden sahası profesyonel çekimleri",
      "İhracat fuarlarına özel teknik katalog ve sunum filmleri",
      "B2B kurumsal kimlik ve LinkedIn/global dijital görünürlük",
    ],
    deliverables: [
      "Fabrika ve üretim hattı tanıtım filmi",
      "İngilizce/Türkçe teknik ürün katalog tasarımı",
      "Fuar stand grafikleri ve B2B sosyal medya yönetimi",
    ],
    heroMediaId: "ana-3",
  },
  {
    slug: "gida-gastronomi-fmcg-uretim",
    title: "Gıda, Gastronomi & Yerel Üretim",
    shortTitle: "Gıda & Gastronomi",
    metaTitle: "Gıda, Gastronomi ve FMCG Markaları İçin Prodüksiyon & Tasarım | 03Ajans",
    metaDescription:
      "Gastronomi şehri Afyonkarahisar ve Türkiye genelindeki gıda üreticileri için ambalaj tasarımı, iştah açıcı yemek/ürün çekimi ve sosyal medya.",
    headline: "Lezzeti ve üretim kalitesini ilk karede hissettirin.",
    lead: "Gıda ambalaj tasarımından yüksek hızlı (slow-motion) ürün çekimlerine kadar raf ve ekranda fark yaratan gastronomi iletişimi kuruyoruz.",
    highlights: [
      "Raf rekabetinde ayrışan ambalaj ve etiket tasarımı",
      "Stüdyo yemek/ürün fotoğraf ve video prodüksiyonu",
      "Üretim hijyenini ve hikâyesini anlatan marka filmleri",
    ],
    deliverables: [
      "Ambalaj, kutu ve etiket sistemleri",
      "Ürün ve gastronomi fotoğraf/video seti",
      "Sosyal medya içerik üretimi ve kampanya görselleri",
    ],
    heroMediaId: "ana1",
  },
  {
    slug: "insaat-mimarlik-gayrimenkul",
    title: "İnşaat, Mimarlık & Gayrimenkul",
    shortTitle: "İnşaat & Mimarlık",
    metaTitle: "İnşaat, Mimarlık ve Gayrimenkul Projeleri Kreatif Ajans | 03Ajans",
    metaDescription:
      "Konut projeleri, mimarlık ofisleri ve gayrimenkul geliştiricileri için proje lansmanı, mimari çekim, katalog ve dijital vitrin.",
    headline: "Mimari vizyonu yatırımcı güvenine dönüştüren sunum.",
    lead: "Proje lansman filmlerinden prestij kataloglarına, şantiye süreç belgesellerinden dijital tanıtım kampanyalarına kadar yapı sektörüne özel kreatif çözümler üretiyoruz.",
    highlights: [
      "Proje kimliği ve lansman iletişim stratejisi",
      "Mimari iç/dış mekân fotoğraf ve sinematik video çekimi",
      "Prestij satış kataloğu ve yatırımcı sunum dosyaları",
    ],
    deliverables: [
      "Proje lansman filmi ve sosyal medya Reels seti",
      "Baskılı satış kataloğu ve kat planı görselleştirme",
      "Kurumsal web sitesi ve lansman kampanya tasarımı",
    ],
    heroMediaId: "ana-4",
  },
  {
    slug: "otomotiv-yedek-parca-teknik-servis",
    title: "Otomotiv, Yedek Parça & Teknik Servis",
    shortTitle: "Otomotiv & Yedek Parça",
    metaTitle: "Otomotiv ve Yedek Parça Sektörü Dijital Pazarlama & Prodüksiyon | 03Ajans",
    metaDescription:
      "Otomotiv, batarya, yedek parça üreticileri ve teknik servisler için dinamik video prodüksiyon, ürün kataloğu ve marka iletişimi.",
    headline: "Mühendislik hassasiyetini yansıtan yüksek tempolu prodüksiyon.",
    lead: "Tredium ve Diktaş gibi teknik üretim ve ekipman markalarında olduğu gibi; ürün dayanıklılığını ve teknik üstünlüğü net görsel dille anlatıyoruz.",
    highlights: [
      "Teknik parça ve performans odaklı ürün çekimleri",
      "Bayi ve son kullanıcıya yönelik ürün kataloğu tasarımı",
      "Dinamik kurgulu tanıtım videoları ve sosyal medya",
    ],
    deliverables: [
      "Ürün teknik tanıtım videoları",
      "Bayi kataloğu ve ambalaj grafikleri",
      "Sosyal medya ve dijital reklam kreatifleri",
    ],
    heroMediaId: "ana-3",
  },
  {
    slug: "egitim-kurs-akademik-pazarlama",
    title: "Eğitim, Kurslar & Uzaktan Akademi",
    shortTitle: "Eğitim & Akademi",
    metaTitle: "Eğitim Kurumları ve Akademiler İçin Kreatif İletişim & Video | 03Ajans",
    metaDescription:
      "Özel okullar, kurs merkezleri ve online akademiler için kayıt dönemi kampanyaları, tanıtım filmleri ve düzenli sosyal medya yönetimi.",
    headline: "Veli ve öğrenciye güven veren modern eğitim iletişimi.",
    lead: "Kampüs yaşamını, eğitmen kadrosunu ve başarı hikâyelerini samimi ama yüksek prodüksiyon kalitesiyle izleyiciye aktarıyoruz.",
    highlights: [
      "Kayıt dönemi odaklı kampanya ve video serileri",
      "Kampüs, sınıf ve etkinlik fotoğraf/video çekimleri",
      "Kurumsal broşür, katalog ve dijital içerik yönetimi",
    ],
    deliverables: [
      "Kurum tanıtım filmi ve öğrenci/eğitmen röportajları",
      "Kayıt dönemi sosyal medya ve açık hava tasarımları",
      "Dijital içerik takvimi ve web arayüzü",
    ],
    heroMediaId: "ana-2",
  },
  {
    slug: "hukuk-danismanlik-finans",
    title: "Hukuk, Danışmanlık & Kurumsal Finans",
    shortTitle: "Hukuk & Danışmanlık",
    metaTitle: "Hukuk, Danışmanlık ve Finans Kurumları İçin Marka Kimliği | 03Ajans",
    metaDescription:
      "Kurumsal danışmanlık, finans ve hukuk büroları için ağırbaşlı, net ve güvenilir kurumsal kimlik, web sitesi ve içerik tasarımı.",
    headline: "Abartıdan uzak, otorite ve netlik taşıyan kurumsal duruş.",
    lead: "Ciddiyet ve güvenin temel olduğu profesyonel hizmet alanlarında; tipografik disiplin, sade renk paleti ve temiz dijital deneyim kuruyoruz.",
    highlights: [
      "Yalın ve zamansız kurumsal kimlik tasarımı",
      "Kurumsal rapor, sunum ve basılı yayın grafikleri",
      "Hızlı, erişilebilir ve güvenilir kurumsal web sitesi",
    ],
    deliverables: [
      "Kurumsal kimlik ve marka kılavuzu",
      "Yönetici portre ve ofis fotoğraf çekimleri",
      "Kurumsal web tasarımı ve içerik mimarisi",
    ],
    heroMediaId: "ana-5",
  },
  {
    slug: "tekstil-moda-giyim-ureticileri",
    title: "Tekstil, Moda & Giyim Üretimi",
    shortTitle: "Tekstil & Moda",
    metaTitle: "Tekstil ve Moda Markaları İçin Lookbook, Prodüksiyon & Kreatif | 03Ajans",
    metaDescription:
      "Moda, hazır giyim ve tekstil üreticileri için editoryal lookbook çekimleri, kampanya filmleri, e-ticaret görselleri ve marka yönetimi.",
    headline: "Kumaşı, silüeti ve marka tavrını öne çıkaran editoryal çekimler.",
    lead: "Nuvera Concept gibi estetik odaklı konsept markalardaki tecrübemizle; koleksiyon ruhunu yüksek kontrastlı editoryal görseller ve dinamik Reels filmleriyle taşıyoruz.",
    highlights: [
      "Sezonluk lookbook ve kampanya prodüksiyonu",
      "Dikey sosyal medya moda filmleri ve renk düzenleme",
      "Marka kimliği, etiket/ambalaj ve dijital vitrin",
    ],
    deliverables: [
      "Koleksiyon tanıtım filmi ve Reels serisi",
      "Editoryal fotoğraf çekimi ve retouch",
      "Katalog, ambalaj ve sosyal medya sanat yönetimi",
    ],
    heroMediaId: "ana-3",
  },
  {
    slug: "b2b-yazilim-teknoloji-saas",
    title: "B2B Hizmetler, Yazılım & Teknoloji",
    shortTitle: "Yazılım & Teknoloji",
    metaTitle: "Yazılım, SaaS ve Teknoloji Şirketleri İçin Marka & Ürün İletişimi | 03Ajans",
    metaDescription:
      "Daysoft gibi teknoloji ve yazılım şirketleri için ürün lansman videoları, modern marka kimliği, sosyal medya ve web deneyimi.",
    headline: "Karmaşık teknolojiyi sade ve ikna edici görsel dile çevirin.",
    lead: "Yazılım ürünlerinin ve B2B teknoloji hizmetlerinin değer önerisini netleştiren marka sistemleri, ürün tanıtım videoları ve modern web deneyimleri kuruyoruz.",
    highlights: [
      "Teknoloji ve SaaS odaklı görsel kimlik sistemleri",
      "Ürün arayüzü ve fayda odaklı tanıtım videoları",
      "Yüksek performanslı web tasarımı ve B2B içerik üretimi",
    ],
    deliverables: [
      "Kurumsal kimlik ve ürün tasarım dili",
      "Ürün lansman filmi ve motion tasarım",
      "Sosyal medya teknik içerik serileri ve web sitesi",
    ],
    heroMediaId: "ana1",
  },
];

export function getServiceBySlug(slug: string): SeoPageEntry | undefined {
  return SERVICE_ENTRIES.find((s) => s.slug === slug);
}

export function getSectorBySlug(slug: string): SeoPageEntry | undefined {
  return SECTOR_ENTRIES.find((s) => s.slug === slug);
}