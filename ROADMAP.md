# ROADMAP — Seelab

Öncelik sırasına göre. Her aşama bir öncekinin bitmesine bağlıdır. Tahmini süreler yoktur;
doğrulanmamıştır.

## Aşama 0 — Yerel sağlık (şimdi)

- [ ] `npm run build` hatasını çöz (Google font / Turbopack).
- [ ] Lint hatalarını düzelt (`language-provider.tsx`, `theme-toggle.tsx`).
- [x] Supabase bağlantı katmanı ve health kontrolü.

## Aşama 1 — Güven ve içerik (MVP öncesi zorunlu)

- [ ] Uydurma sosyal kanıt, metrik ve fiyat iddialarını kaldır (`app/(marketing)/page.tsx`).
- [ ] Almanca içerik ve dil varsayılanı kararı.
- [ ] Impressum, Datenschutz, AGB sayfaları (DSGVO/DDG).
- [ ] Güvenlik başlıkları (`next.config.ts`).

## Aşama 2 — Veri ve kimlik

- [ ] Tablo şeması tasarımı (scripts, actors, videos) → **kullanıcı onayı**.
- [ ] RLS politikaları ve test.
- [ ] Supabase Auth ile giriş/kayıt; demo bypass kaldırılması.
- [ ] `(app)` layout'una oturum koruması.
- [ ] Dashboard ve listelerin demo veri yerine Supabase'den okuması.

## Aşama 3 — Üretim entegrasyonları

- [ ] Kie.ai dokümantasyonu, maliyet ve kota kontrolü → onay.
- [ ] Kie.ai video üretim akışı (sunucu tarafı route, anahtar sadece sunucuda).
- [ ] ElevenLabs gerekli mi karar (Kie.ai ses üretimi doğrulanmalı).
- [ ] Üretim durumu takibi ve hata yönetimi.

## Aşama 4 — Test ve yayın

- [ ] Test altyapısı (şu an test yok).
- [ ] Production build ve lint temiz.
- [ ] Hosting kararı (ör. Vercel) ve ortam değişkenleri.
- [ ] Gerçek marka bilgileri (isim, renk, logo) — kullanıcı ile birlikte karar.
- [ ] Yayın öncesi içerik ve hukuki gözden geçirme.

## MVP tanımı (öneri)

Giriş yapılabilen, Supabase'de kayıt tutan, tek bir entegrasyon (Kie.ai) ile gerçek bir
UGC video üretebilen, Almanca ve TR arayüzlü sürüm. Bu tanım kullanıcı onayı bekliyor.
