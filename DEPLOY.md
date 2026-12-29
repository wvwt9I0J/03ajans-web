# 03Ajans — GitHub & Yeni Vercel Proje Yayın Rehberi

Bu proje mevcut `bdy-company-1.0` projesinden tamamen bağımsız yeni bir Vercel projesi olarak yayınlanmak üzere hazırlanmıştır.

## 1. GitHub Deposuna Gönderim

```bash
cd 03ajans-web
git init
git add .
git commit -m "feat: initial 03Ajans web platform, Go media engine, and NLE admin studio"
gh repo create 03ajans-web --private --source=. --push
```

> Not: `.env.local`, `.data/` ve `optimized-videos/` klasörleri `.gitignore` içindedir; şifreler veya 150 MB ham MP4 dosyaları GitHub deposuna gitmez.

## 2. Yeni Vercel Projesi Oluşturma (bdy-company-1.0'dan bağımsız)

1. Vercel Dashboard -> **Add New... -> Project** -> GitHub'dan `03ajans-web` deposunu seçin.
2. **Environment Variables** (Secret olarak ekleyin):
   - `ADMIN_PASSWORD_HASH`: `.env.local` içindeki `scrypt:...` hash değeri (yeni şifre hash üretmek için `npm run admin:hash -- "<yeni-sifre>"`)
   - `ADMIN_SESSION_SECRET`: 32+ bayt rastgele hex anahtar
   - `NEXT_PUBLIC_SITE_URL`: `https://www.03ajans.com`

## 3. Veritabanı (Neon Postgres) & 4K Medya Depolama (Vercel Blob) Bağlama

Yeni `03ajans-web` projesinin **Storage** sekmesinden:
1. **Create Database -> Neon Postgres** -> Projeye bağlayın (`DATABASE_URL` otomatik eklenir).
2. **Create Database -> Blob (`03ajans-media`, Region: `fra1`, Access: `Public`)** -> Projeye bağlayın (`BLOB_READ_WRITE_TOKEN` otomatik eklenir).

Ardından lokalden bir kez env çekip optimize videoları yeni Blob mağazasına yükleyin ve veritabanını besleyin:

```bash
npx vercel link --project 03ajans-web
npx vercel env pull .env.local --yes
npm run media:upload-blob
npm run db:push
npm run db:seed
```

Sonrasında `git add src/data/blob-urls.json && git commit -m "chore: link optimized blob video URLs" && git push` yaparak tüm 30 videonun Vercel Blob CDN üzerinden anında açılmasını sağlayın.

## 4. Go Medya Optimizasyon Motoru (Lokal)

```bash
npm run optimize:media   # Tüm görsel (100% orijinal çözünürlük WebP) + video (+faststart & poster)
npm run optimize:images  # Sadece görseller
npm run optimize:videos  # Sadece videolar
```