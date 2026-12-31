# PROJECT_STATUS — Seelab

**Son güncelleme:** 2026-12-31

## Özet

Seelab, GoatStarter kitinden türetilmiş bir Next.js 16 arayüz prototipidir. Yerel olarak
çalışır (`npm run dev`, demo modu). Gerçek video/ses üretimi, kimlik doğrulama ve veri
kalıcılığı **henüz yoktur**.

## Tamamlanan

- Kurulum: ZIP `uygulamakur.co\sahne\` altına açıldı, `npm install` tamamlandı.
- Geliştirme sunucusu: `http://localhost:3000` → HTTP 200 (`/dashboard` dahil).
- Supabase bağlantı katmanı: `lib/supabase.ts` (fetch tabanlı, ek paket yok).
- Sağlık kontrolü: `GET /api/health/supabase` → `{"configured":true,"ok":true,"status":200}` (test edildi).
- `.env.local` oluşturuldu (Supabase URL + publishable key), `.gitignore` içinde.
- Sayfalar (kit'ten): marketing, dashboard, actors, scripts, settings, login/signup (demo).

## Çalışan / çalışmayan

| Alan | Durum |
|---|---|
| Marketing sayfası, TR/EN geçişi | Çalışıyor (arayüz) |
| Dashboard, Actors, Scripts | Çalışıyor, **demo veriyle** |
| Settings (anahtar varlık kontrolü) | Çalışıyor (yalnızca env var kontrolü) |
| Login / Signup | Demo bypass; gerçek auth **yok** |
| Supabase bağlantısı (health) | Çalışıyor (test edildi) |
| Supabase veri okuma/yazma | **Yok** — tablo şeması henüz tanımlı değil |
| Kie.ai (UGC video üretimi) | **Yok** — entegrasyon kodu yazılmadı |
| ElevenLabs (ses) | **Yok** — entegrasyon kodu yazılmadı |
| `npm run build` (Turbopack) | **Başarılı** (2026-12-31 son çalıştırma, exit 0). Önceki hata (`next/font/google` / Turbopack) bu çalıştırmada görülmedi; kök neden belirlenmedi. |
| `npx next build --webpack` | **Başarılı** (önceki doğrulama) |
| Güvenlik başlıkları | `next.config.ts` içinde `headers()` ile eklendi (build ile doğrulandı, canlı yanıtta henüz kontrol edilmedi) |
| Mobil navigasyon | `components/app/mobile-nav.tsx` eklendi (md altında alt menü). Gerçek cihazda görsel test yapılmadı. |
| Marka | **Seelab** (çalışma adı). Marka tescili/çakışma kontrolü yapılmadı. |
| Doğrulanmamış iddialar | Marketing'de metrik, yorum, fiyat ve bazı SSS bölümleri `SHOW_UNVERIFIED = false` ile gizlendi. Hero ("30 saniye"), problem metni ve özellik açıklamaları hâlâ planlanan yetenekleri anlatıyor; gözden geçirilmeli. |
| Dağıtım | Yapılmadı. Hedef `aitechcompany.de` (alt alan adı/alt yol kararı bekliyor). Satış için ödeme, yasal metinler ve Almanca arayüz gerekli. |
| Durum | **Duraklatıldı** — sonraki oturumda devam edilecek. |
| `npm run lint` | **Temiz** (2 hata + 1 uyarı düzeltildi: `theme-toggle.tsx` useSyncExternalStore, `language-provider.tsx` izinli eslint-disable, `page.tsx` kullanılmayan import) |
| `npx tsc --noEmit` | **Temiz** |
| Tablo şeması | **Taslak** (`SCHEMA_PROPOSAL.md`), uygulanmadı, onay bekliyor |

## Tespit edilen hatalar / eksikler

1. Varsayılan `npm run build` (Turbopack) başarısız; webpack ile build geçiyor. Build scripti değişikliği kullanıcı kararı bekliyor.
2. Lint hataları düzeltildi (bkz. tablo yukarıda).
3. `(app)` layout'unda oturum kontrolü yok; dashboard doğrudan açılabiliyor.
4. Marketing sayfasında doğrulanmamış iddialar: "300+ DTC brands", "+38% CTR", "6.4% CTR", uydurma referans isimleri, fiyat planları. Müşteriye gösterilmeden önce kaldırılmalı.
5. Yasal sayfalar yok (Impressum, Datenschutz, AGB).
6. Almanca içerik yok.
7. Güvenlik başlıkları (`next.config.ts`) tanımlı değil.

## Sonraki adımlar

1. Build hatasını doğrula (Google font erişimi mi, Next/Turbopack sürümü mü).
2. Lint hatalarını düzelt (küçük, izole değişiklik).
3. Tablo şeması tasarla → **kullanıcı onayı** → RLS politikalarıyla oluştur.
4. Supabase Auth ile gerçek giriş; `(app)` layout'una oturum kontrolü.
5. Kie.ai ve ElevenLabs için API dokümantasyonu ve maliyet kontrolü → onay → entegrasyon.
6. Marka kararları (isim, renk, logo) — kullanıcı ile birlikte.

## Doğrulanamayanlar

- Kie.ai ve ElevenLabs'in güncel API uç noktaları ve fiyatları bu oturumda doğrulanmadı.
- Kie.ai'nin ses üretip üretmediği doğrulanmadı.
- Production build'in çalışıp çalışmayacağı doğrulanmadı.
