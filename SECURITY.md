# SECURITY — Seelab

Bu belge mevcut güvenlik durumunu ve eksikleri listeler. Gerçek değerler (anahtar, şifre)
bu dosyaya **yazılmaz**.

## 1. API anahtarlarının korunması

- Anahtarlar yalnızca `.env.local` içinde tutulur. `.gitignore` bu dosyayı dışarıda bırakır (`.env`, `.env.local`, `.env*.local`).
- `NEXT_PUBLIC_` ile başlayan değişkenler tarayıcıya gider. Yalnızca publishable/anon anahtarlar bu öneke sahip olmalıdır.
- `SUPABASE_SERVICE_ROLE_KEY` ve `KIE_API_KEY`, `ELEVENLABS_API_KEY` **asla** `NEXT_PUBLIC_` ile tanımlanmamalı; yalnızca sunucu kodunda kullanılmalı.
- Eksik: Bir publishable anahtar bu geliştirme oturumunda sohbet geçmişine girdi. Güvenlik açısından Supabase panelinden yenilenmesi önerilir.
- Log kontrolü: Geliştirme loglarında `sb_publishable` araması sonucu 0 eşleşme (test edildi).

## 2. Supabase RLS politikaları

- **Mevcut durum:** Tablo yok. RLS politikası yok. Bu nedenle korunacak veri henüz yok.
- Doğrulanan: REST kök adresi (`/rest/v1/`) publishable anahtarla **401** döner ("Secret API key required"). Yani tablo erişimi yalnızca RLS politikalarıyla tanımlı izinlerle olacak.
- Tablolar oluşturulduğunda kural: her tabloda RLS **açık** olmalı, kullanıcıya ait satırlar `auth.uid()` ile sınırlanmalı, politika olmayan tablo erişime kapalı kalmalı.
- Tablo tasarımı ve politika yazımı **kullanıcı onayı** olmadan yapılmaz.

## 3. Kullanıcı kimlik doğrulaması

- **Mevcut durum: yok.** `/login` ve `/signup` demo bypass çalıştırır; form varsayılan olarak `demo@demo.app` / `demodemo` ile doldurulur.
- `app/(app)/layout.tsx` içinde oturum kontrolü yok. `/dashboard` ve diğer `(app)` sayfaları doğrudan açılır.
- Gereken: Supabase Auth ile giriş, `(app)` layout'unda sunucu tarafı oturum kontrolü, demo bypass kaldırılması.

## 4. Veri güvenliği

- Müşteri senaryoları ve kişisel veriler dış servislere (Kie.ai, ElevenLabs) **onay olmadan gönderilmez**.
- Test için sahte metin kullanılmalı.
- Almanya için DSGVO: kişisel veri işleme kaydı, sözleşme (AVV) ve gizlilik metni gerekir. Henüz hazırlanmadı.
- `/api/health/supabase` herkese açık. Yalnızca `configured`, `ok`, `status` döner; anahtar veya hata ayrıntısı dönmez.

## 5. Tespit edilen güvenlik eksiklikleri

| # | Eksik | Risk | Durum |
|---|---|---|---|
| 1 | Demo giriş bypass'ı | Yüksek | Açık |
| 2 | `(app)` oturum kontrolü yok | Yüksek | Açık |
| 3 | Güvenlik başlıkları (CSP, HSTS, X-Frame-Options) yok | Orta | Açık (`next.config.ts`) |
| 4 | Publishable anahtar sohbet geçmişinde | Düşük–orta | Yenileme önerilir |
| 5 | Health endpoint'in hız sınırı yok | Düşük | Açık |
| 6 | Yasal sayfalar (Impressum, Datenschutz) yok | Hukuki risk | Açık |
| 7 | Doğrulanmamış marketing iddiaları | Hukuki risk (UWG) | Açık |
| 8 | Test altyapısı yok, güvenlik testi yapılmadı | Orta | Açık |

## Doğrulanamayanlar

- Supabase proje ayarlarında (ör. e-posta doğrulama, şifre politikası) bu oturumda kontrol edilmedi.
- Production dağıtımında HTTPS/başlıklar kontrol edilmedi (build başarısız).
