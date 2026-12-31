# Seelab

**Write the script, pick an actor, your UGC ad is ready.** Seelab is the AI UGC
ad studio for DTC brands — AI actors deliver your script as authentic-looking
vertical UGC ads. No camera, no set, no influencer fees.

## Quick start

```bash
npm install
npm run dev          # → http://localhost:3000  (demo mode, no keys needed)
```

## Make it yours

Open this folder in **Claude Code** and say **"set up this project"** (or run
**`/setup`**). It asks for your brand, colors, and your **Kie.ai** +
**ElevenLabs** keys, then wires them in. By hand? See [`SETUP.md`](./SETUP.md).

## What it needs (all optional — demo mode works with none)

| Integration | Powers |
|---|---|
| **Kie.ai** (`KIE_API_KEY`) | The UGC actor video where the script is performed |
| **ElevenLabs** (`ELEVENLABS_API_KEY`) | Lifelike voiceover in the actor's voice |
| **Supabase** | Stores scripts, actors & rendered videos |

## Pages

`Overview` (studio hero + UGC gallery + analytics) · `Videos` (UGC ad grid) ·
`Scripts` (hook/body/CTA library) · `Actors` (AI presenter roster) · `Settings`.

Built on the GoatStarter template — Next.js 16 · React 19 · Tailwind v4.

## Türkçe kısa özet

**Durum:** Arayüz prototipi. Gerçek video/ses üretimi henüz bağlı değil. Ayrıntı: [`PROJECT_STATUS.md`](./PROJECT_STATUS.md).

**Gereksinimler:** Node.js 20.9+ (geliştirmede Node v26 ile çalıştırıldı), npm.

**Ortam değişkenleri:** `.env.example` → `.env.local`. Hepsi isteğe bağlı; boş bırakılırsa demo modu çalışır. `.env.local` commit edilmez.

| Değişken | Durum |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Health kontrolünde kullanılıyor |
| `SUPABASE_SERVICE_ROLE_KEY` | Kullanılmıyor; istemciye verilmez |
| `KIE_API_KEY`, `ELEVENLABS_API_KEY` | Entegrasyon kodu yok |

**Yerel kontrol:**
- `http://localhost:3000` — marketing
- `http://localhost:3000/dashboard` — demo dashboard
- `http://localhost:3000/api/health/supabase` — Supabase durumu (JSON)

**Kaynak:** GoatStarter koleksiyonundan türetilmiştir (bkz. [`MADE-BY.md`](./MADE-BY.md)). Kullanım koşullarını kontrol edin.

**Güvenlik ve yol haritası:** [`SECURITY.md`](./SECURITY.md), [`ROADMAP.md`](./ROADMAP.md).
