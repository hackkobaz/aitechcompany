/**
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │  app.config.ts — the single source of truth for this starter.            │
 * │  Every user-facing string is bilingual: { tr, en }.                      │
 * │  Run `/setup` (or say "bu projeyi kur") to rebrand.                       │
 * └──────────────────────────────────────────────────────────────────────────┘
 */
import type { L } from "@/lib/i18n/config";

export type IconName = string;

export interface NavItem { label: L; href: string; icon: IconName; }
export interface Feature { icon: IconName; title: L; body: L; }
export interface Stat { value: string; label: L; }
export interface PricingTier { name: string; price: string; period?: string; tagline: L; features: L[]; cta: L; featured?: boolean; }
export interface FaqItem { q: L; a: L; }
export interface Integration { key: string; name: string; envVars: string[]; required: boolean; docsUrl: string; purpose: string; }

export interface AppConfig {
  name: string;
  tagline: L;
  description: L;
  domain: string;
  logoText: string;
  accentName: string;
  marketing: {
    badge: L; heroTitle: L; heroAccent: L; heroSubtitle: L; heroCtaPrimary: L; heroCtaSecondary: L;
    features: Feature[]; stats: Stat[]; pricing: PricingTier[]; faq: FaqItem[];
  };
  nav: NavItem[];
  integrations: Integration[];
}

export const appConfig: AppConfig = {
  name: "Seelab",
  tagline: { tr: "Senaryoyu yaz, aktörü seç, UGC reklamın hazır.", en: "Write the script, pick an actor, your UGC ad is ready." },
  description: {
    tr: "Seelab, DTC markaları için AI aktörlerin senaryonu özgün görünümlü UGC reklam videolarına dönüştüren stüdyodur — kamera, set ve influencer ücreti olmadan.",
    en: "Seelab is the studio where AI actors turn your script into authentic-looking UGC ad videos for DTC brands — no camera, no set, no influencer fees.",
  },
  domain: "[Domain]",
  logoText: "Sa",
  accentName: "coral",

  marketing: {
    badge: { tr: "AI UGC reklam stüdyosu", en: "AI UGC ad studio" },
    heroTitle: {
      tr: "Bir UGC reklamı çekmek artık",
      en: "Shooting a UGC ad now takes",
    },
    heroAccent: {
      tr: "30 saniye sürüyor.",
      en: "thirty seconds.",
    },
    heroSubtitle: {
      tr: "Seelab senaryonu alır, ona uygun bir AI aktör seçer ve metni özgün bir UGC reklamı gibi sunan dikey bir video üretir. Kamera yok, set yok, influencer ücreti yok — sadece dönüştüren reklamlar.",
      en: "Seelab takes your script, casts a matching AI actor, and produces a vertical video where they deliver it like an authentic UGC ad. No camera, no set, no influencer fees — just ads that convert.",
    },
    heroCtaPrimary: { tr: "UGC üret", en: "Make a UGC ad" },
    heroCtaSecondary: { tr: "Örnekleri gör", en: "See examples" },
    features: [
      { icon: "wand-sparkles", title: { tr: "Senaryo motoru", en: "Script engine" }, body: { tr: "Ürününü anlat; Seelab kancası güçlü, dönüştüren UGC senaryoları yazar — hook, gövde ve CTA hazır.", en: "Describe your product; Seelab writes high-converting UGC scripts — hook, body and CTA, ready to shoot." } },
      { icon: "users-round", title: { tr: "AI aktör kadrosu", en: "AI actor cast" }, body: { tr: "Markana uyan bir aktör seç — Gen-Z vlogger, sıcak anne, sakin reviewer. Hepsi farklı aksan ve enerjide.", en: "Cast an actor that fits your brand — Gen-Z vlogger, cozy mom, calm reviewer. Each with a distinct accent and energy." } },
      { icon: "mic", title: { tr: "Gerçekçi seslendirme", en: "Lifelike voiceover" }, body: { tr: "ElevenLabs sesleriyle metin doğal, duygulu ve nefes alan bir konuşmaya dönüşür — robot değil.", en: "ElevenLabs voices turn the script into natural, emotive, breathing speech — never robotic." } },
      { icon: "captions", title: { tr: "Otomatik altyazı & kurgu", en: "Auto captions & cuts" }, body: { tr: "Vurgulu altyazılar, zıplayan kesimler ve b-roll otomatik eklenir; her video TikTok ritminde iner.", en: "Punchy captions, jump cuts and b-roll are added automatically; every video lands on the TikTok beat." } },
      { icon: "git-branch", title: { tr: "Hook varyantları", en: "Hook variants" }, body: { tr: "Tek senaryodan 6 hook varyantı üret, hook skorlarını gör ve en iyi dönüşeni A/B test et.", en: "Spin 6 hook variants from one script, see hook scores, and A/B test the one that converts best." } },
      { icon: "send", title: { tr: "Tek tıkla yayın", en: "One-click publishing" }, body: { tr: "TikTok, Reels, Shorts ve Meta Ads için doğru oran/boyutta dışa aktar — tek panelden dağıt.", en: "Export at the right ratio for TikTok, Reels, Shorts and Meta Ads — distribute from one panel." } },
      { icon: "chart-line", title: { tr: "Hook analitiği", en: "Hook analytics" }, body: { tr: "Hangi hook, hangi aktör, hangi açı dönüşüyor? CTR ve hook skoruyla bir sonraki reklamı daha akıllı yap.", en: "Which hook, actor and angle converts? Use CTR and hook score to make the next ad smarter." } },
    ],
    stats: [],
    pricing: [
      { name: "Starter", price: "$0", period: "/ay", tagline: { tr: "İlk UGC reklamını denemek için.", en: "To try your first UGC ad." }, features: [{ tr: "Ayda 5 video", en: "5 videos / mo" }, { tr: "3 AI aktör", en: "3 AI actors" }, { tr: "Watermark'lı dışa aktarma", en: "Watermarked export" }, { tr: "Hook skoru", en: "Hook score" }], cta: { tr: "Ücretsiz başla", en: "Start free" } },
      { name: "Creator", price: "$49", period: "/ay", tagline: { tr: "Sürekli reklam üreten DTC markası için.", en: "For a DTC brand always testing ads." }, features: [{ tr: "Sınırsız video", en: "Unlimited videos" }, { tr: "Tüm AI aktörler", en: "All AI actors" }, { tr: "ElevenLabs seslendirme", en: "ElevenLabs voiceover" }, { tr: "Hook varyant & A/B test", en: "Hook variants & A/B test" }, { tr: "Watermark yok", en: "No watermark" }], cta: { tr: "30 gün ücretsiz dene", en: "Try free for 30 days" }, featured: true },
      { name: "Brand", price: "$199", period: "/ay", tagline: { tr: "Ajans & çok markalı ekipler için.", en: "For agencies & multi-brand teams." }, features: [{ tr: "Creator'daki her şey", en: "Everything in Creator" }, { tr: "Marka kütüphanesi & roller", en: "Brand library & roles" }, { tr: "Özel aktör eğitimi", en: "Custom actor training" }, { tr: "API & toplu üretim", en: "API & batch generation" }], cta: { tr: "Bize ulaş", en: "Talk to us" } },
    ],
    faq: [
      { q: { tr: "Denemek için anahtar gerekli mi?", en: "Do I need any keys to try it?" }, a: { tr: "Hayır. Seelab örnek aktörler, senaryolar ve üretilmiş UGC reklamlarıyla demo modda açılır; hemen tıklayıp gezebilirsin. Canlı üretim için Kie.ai ve ElevenLabs anahtarını /setup ile bağla.", en: "No. Seelab boots in demo mode with sample actors, scripts and generated UGC ads so you can click around immediately. Wire your Kie.ai and ElevenLabs key via /setup for live generation." } },
      { q: { tr: "Aktörler gerçek insan mı?", en: "Are the actors real people?" }, a: { tr: "Hayır — Seelab'ın aktörleri tamamen AI ile üretilen, kurgusal sunuculardır. Gerçek bir kişiyi taklit etmez; markana uygun bir persona seçer ve senaryonu o sunar.", en: "No — Seelab's actors are fully AI-generated, fictional presenters. They don't impersonate a real person; you pick a persona that fits your brand and they deliver your script." } },
      { q: { tr: "Hangi formatlar çıkıyor?", en: "What does it output?" }, a: { tr: "Vurgulu altyazılı dikey MP4'ler (9:16) — TikTok, Reels, Shorts ve Meta Ads için doğru oranlarda. Yatay varyant da üretebilir.", en: "Vertical MP4s (9:16) with punchy captions — at the right ratios for TikTok, Reels, Shorts and Meta Ads. It can also produce a landscape variant." } },
      { q: { tr: "Teknoloji nedir?", en: "What's the stack?" }, a: { tr: "Next.js 16, React 19, Tailwind v4. Üretim Kie.ai (video) ve ElevenLabs (ses) ile çalışır. Her yere dağıtabileceğin standart bir uygulama.", en: "Next.js 16, React 19, Tailwind v4. Generation runs on Kie.ai (video) and ElevenLabs (voice). A standard app you can deploy anywhere." } },
    ],
  },

  nav: [
    { label: { tr: "Genel", en: "Overview" }, href: "/dashboard", icon: "layout-dashboard" },
    { label: { tr: "Videolar", en: "Videos" }, href: "/videos", icon: "clapperboard" },
    { label: { tr: "Senaryolar", en: "Scripts" }, href: "/scripts", icon: "scroll-text" },
    { label: { tr: "Aktörler", en: "Actors" }, href: "/actors", icon: "users-round" },
    { label: { tr: "Ayarlar", en: "Settings" }, href: "/settings", icon: "settings" },
  ],

  integrations: [
    { key: "kie", name: "Kie.ai", envVars: ["KIE_API_KEY"], required: false, docsUrl: "https://kie.ai/api-key", purpose: "Generates the UGC actor video where the script is performed." },
    { key: "elevenlabs", name: "ElevenLabs", envVars: ["ELEVENLABS_API_KEY"], required: false, docsUrl: "https://elevenlabs.io/app/settings/api-keys", purpose: "Lifelike voiceover that delivers the script in the actor's voice." },
    { key: "supabase", name: "Supabase", envVars: ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY"], required: false, docsUrl: "https://supabase.com/dashboard/project/_/settings/api", purpose: "Stores scripts, actors and rendered videos. Without it, runs in demo mode." },
  ],
};

export default appConfig;
