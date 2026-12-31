"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight, ArrowRight, Wand2, UsersRound, Mic, Captions, GitBranch, Send,
  Check, Sparkles, Plus, Minus, Zap, Clapperboard, ScrollText, Quote, Star,
  Store, Building2, Briefcase, Smartphone, Share2, ShieldCheck,
  Film, Type, PenLine, Layout,
} from "lucide-react";
import { LogoMark } from "@/components/ui/logo";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { ActorCard } from "@/components/actor-card";
import { useLang } from "@/components/i18n/language-provider";
import { cn } from "@/lib/utils";

const moduleIcons = [Wand2, UsersRound, Mic, Captions, GitBranch, Send];

// Bu bölümler doğrulanmamış iddia içerir (metrik, müşteri yorumu, fiyat). Doğrulanana kadar gizli.
const SHOW_UNVERIFIED = false;

const content = {
  tr: {
    nav: ["Ne yapar", "Nasıl çalışır", "Fiyatlar"], signin: "Giriş yap", demo: "Demoyu dene",
    badge: "AI UGC reklam stüdyosu",
    h1a: "Bir UGC reklamı çekmek artık", h1b: "30 saniye.", h1c: "Kamera yok. Set yok. Influencer yok.",
    sub: "Seelab senaryonu alır, ona uygun bir AI aktör seçer ve metni özgün bir UGC reklamı gibi sunan dikey bir video üretir. Tek bir DTC ekibinin haftalarca yaptığı işi, sen birkaç dakikada yaparsın.",
    cta1: "UGC üret", cta2: "Nasıl göründüğüne bak", note: "· kart yok · 30 saniyelik demo",
    proofAvatars: "300+ DTC markası reklamlarını Seelab'da üretiyor.",
    marqueeTitle: "Seelab her DTC kategorisini sunar",
    marquee: ["Cilt bakımı", "Kahve", "Protein", "Telefon kılıfı", "Uyku", "Takı", "Outdoor", "Ayakkabı", "Vitamin", "Mum", "Parfüm", "Aksesuar"],
    problemKicker: "Kaos",
    problemH: ["UGC çekmek pahalı.", "Influencer geç yanıt veriyor, çekim günlerce sürüyor."],
    problemBody: "Bir kreatöre brief yaz, fiyatta anlaş, ürünü kargola, çekimi bekle, revizyon iste, lisansı çöz... ve elinde tek bir video olur. Test edecek 30 hook'a ihtiyacın varken. Seelab bütün bu işi tek panele ve birkaç dakikaya indirir.",
    problemStats: [
      { n: "$450", l: "tek UGC videosu için kreatör ücreti" },
      { n: "9 gün", l: "brief'ten teslime ortalama süre" },
      { n: "1", l: "elde ettiğin video (30 lazımken)" },
      { n: "%40", l: "kullanamadığın çekim oranı" },
    ],
    whatKicker: "Ne yapar",
    whatH: ["Bütün bir UGC ekibinin işi,", "tek panelde, saniyeler içinde."],
    modules: [
      { t: "Senaryo motoru", b: "Ürününü anlat; Seelab kancası güçlü, dönüştüren UGC senaryoları yazar — hook, gövde ve CTA hazır." },
      { t: "AI aktör kadrosu", b: "Markana uyan bir aktör seç — Gen-Z vlogger, sıcak anne, sakin reviewer. Hepsi farklı aksan ve enerjide." },
      { t: "Gerçekçi seslendirme", b: "ElevenLabs sesleriyle metin doğal, duygulu ve nefes alan bir konuşmaya dönüşür — robot değil." },
      { t: "Otomatik altyazı & kurgu", b: "Vurgulu altyazılar, zıplayan kesimler ve b-roll otomatik eklenir; her video TikTok ritminde iner." },
      { t: "Hook varyantları", b: "Tek senaryodan 6 hook varyantı üret, hook skorlarını gör, en iyi dönüşeni A/B test et." },
      { t: "Tek tıkla yayın", b: "TikTok, Reels, Shorts ve Meta Ads için doğru oran/boyutta dışa aktar — tek panelden dağıt." },
    ],
    showcaseKicker: "UGC galerisi",
    showcaseH: ["Senaryodan reklama,", "tek sahnede."],
    showcaseSub: "Bunların hepsi demo modda üretildi — gerçek yüz, gerçek video yok. Stilize aktör kartları, gerçek hook'ların.",
    composerKicker: "Canlı dene",
    composerH: ["Aktörü seç,", "sahne değişsin."],
    composerSub: "Bir aktöre dokun — senaryon aynı kalır, sunucu ve enerji anında değişir. Üretimde tam olarak böyle çalışır.",
    composerScript: "Senaryo",
    composerCast: "Kadro",
    composerHook: "Bu serumu 3 hafta bıraktım, sonra cildim küstü...",
    tryKicker: "Videonu üret",
    tryH: ["Ürünü yaz,", "reklamı izle."],
    trySub: "Bir ürün yaz, AI aktörü ve hook stilini seç — sahne anında sana özel bir UGC önizlemesi kurar. Hiçbir gerçek yüz yok; her şey CSS ile çizili.",
    tryProductLabel: "Ürün",
    tryProductPh: "ör. GlowDrop C-vitamini serumu",
    tryDefaultProduct: "GlowDrop serum",
    tryAvatarLabel: "AI aktör",
    tryHookLabel: "Hook stili",
    tryRender: "Önizleme hazır",
    tryScenes: "Sahneler",
    trySceneChips: ["Hook · 0–3sn", "Ürün · 3–12sn", "Kanıt · 12–22sn", "CTA · 22–30sn"],
    tryHookOptions: [
      { label: "Önce/sonra", line: (p: string) => `2 hafta ${p} kullandım, farkı izle...` },
      { label: "Sırrı açıklama", line: (p: string) => `Bunu söylememem gerekiyor ama ${p} her şeyi değiştirdi.` },
      { label: "POV anlatı", line: (p: string) => `POV: ${p} sayesinde sonunda rahatladın.` },
      { label: "Sosyal kanıt", line: (p: string) => `Annem ${p} görünce hemen sipariş verdi.` },
    ],
    stepsKicker: "Nasıl çalışır",
    stepsH: ["Üç adım.", "Otuz saniye."],
    steps: [
      { n: "01", t: "Senaryo", b: "Ürününü yapıştır ya da Seelab'a yazdır. Hook, gövde, CTA — dönüştüren bir UGC akışı." },
      { n: "02", t: "Aktör", b: "Markana uyan bir AI aktör seç. Persona, aksan ve enerjiyi sen belirlersin." },
      { n: "03", t: "Video", b: "Render'a bas. Seslendirme, altyazı ve kurgu otomatik. 30 saniyede dikey reklam hazır." },
    ],
    proof: [
      { big: "30 sn", l: "senaryodan reklama", c: "Aktör seç, render et, indir" },
      { big: "6.4%", l: "en iyi hook CTR'ı", c: "Seelab ile üretilen reklamlarda" },
      { big: "$41K", l: "yıllık tasarruf", c: "Tipik bir DTC markasında çekim maliyetine göre" },
    ],
    testimonialsKicker: "Kullananlar",
    testimonialsH: "Performans pazarlamacıları seviyor.",
    testimonials: [
      { q: "Haftada 4 hook test ediyorduk, şimdi günde 4. Kazanan reklamlarımız Seelab'dan çıkıyor.", n: "Elif D.", r: "Growth Lead · GlowDrop", hue: "25", emoji: "💁‍♀️", metric: "+38% CTR" },
      { q: "Kreatör bütçemizin yarısını kestik, çıktı hacmi 5'e katlandı. CTR de düşmedi.", n: "Marcus B.", r: "Performans Pazarlama · BrewOne", hue: "40", emoji: "🧔", metric: "−54% maliyet" },
      { q: "Hook skoru tek başına değiyor. Render'dan önce neyin tutacağını görüyoruz.", n: "Sora K.", r: "Kurucu · DriftPillow", hue: "320", emoji: "👩‍🦳", metric: "9 gün → 4 dk" },
      { q: "Ajansta 7 marka yönetiyoruz. Seelab ile her birine haftada 20 varyant çıkarıyoruz.", n: "Defne A.", r: "Kreatif Direktör · NorthPeak", hue: "300", emoji: "👩", metric: "20 varyant/hf" },
      { q: "Önce/sonra açısı bizde patladı. İlk haftada en iyi reklam Seelab'dan çıktı.", n: "Tom R.", r: "DTC Kurucu · Velour", hue: "15", emoji: "🧑‍🦰", metric: "6.1% CTR" },
      { q: "Lokalize TR + EN aynı senaryodan tek tıkla. Pazarlamamızı ikiye katladı.", n: "Yağmur S.", r: "Pazarlama · SoleMate", hue: "350", emoji: "🧑‍🦱", metric: "2 dil · 1 panel" },
    ],
    useKicker: "Kimler için",
    useH: ["Bir panel,", "her kreatif ekip."],
    useCases: [
      { icon: "store", t: "E-ticaret markaları", b: "Her SKU için onlarca hook test et; kazananı reklam bütçesine bas. Katalog hızında UGC." },
      { icon: "building", t: "DTC markaları", b: "Marka sesini koru, aktör kadrosunu sabitle, her lansmana özgün bir UGC dalgası üret." },
      { icon: "briefcase", t: "Performans ajansları", b: "Tek panelden çok marka yönet; paylaşılan kütüphane, roller ve toplu render ile ölçekle." },
      { icon: "smartphone", t: "Uygulama & SaaS", b: "Özellik demolarını UGC formatına çevir; App Store ve Reels için dikey tanıtımlar çıkar." },
    ],
    avatarsKicker: "Kadro & hook stilleri",
    avatarsH: ["Sekiz aktör,", "sonsuz sahne."],
    avatarsSub: "Her aktör farklı persona, aksan ve enerjide — hepsi AI üretimi, kurgusal. Bir hook stili seç, kadronu kur.",
    hookStyles: ["Önce/sonra", "POV anlatı", "Sırrı açıklama", "Sosyal kanıt", "Unboxing", "Karşılaştırma", "Liste / 3 sebep", "Soru-cevap"],
    gallery: [
      { name: "Mia", emoji: "💁‍♀️", hue: "25", tag: "Gen-Z vlogger", score: 91 },
      { name: "Deniz", emoji: "🧑‍🦱", hue: "40", tag: "TR influencer", score: 88 },
      { name: "Theo", emoji: "🧔", hue: "320", tag: "Tech reviewer", score: 86 },
      { name: "Lina", emoji: "👩", hue: "350", tag: "Lifestyle anne", score: 89 },
      { name: "Kai", emoji: "🧑‍🦰", hue: "15", tag: "Fitness koçu", score: 84 },
      { name: "Sora", emoji: "👩‍🦳", hue: "300", tag: "Beauty creator", score: 92 },
      { name: "Eda", emoji: "👱‍♀️", hue: "55", tag: "Foodie host", score: 87 },
      { name: "Ren", emoji: "🧑", hue: "280", tag: "Minimalist tech", score: 90 },
    ],
    flowKicker: "Akış",
    flowH: ["Ürünü gir,", "yayına bas."],
    flowSteps: [
      { icon: "pen", t: "Ürün / Senaryo", b: "Ürününü yapıştır; Seelab hook + gövde + CTA yazar." },
      { icon: "users", t: "Aktör seç", b: "Kadrodan markana uyan AI aktörü kur." },
      { icon: "layout", t: "Sahneler", b: "B-roll, kesim ritmi ve vurgulu altyazı otomatik dizilir." },
      { icon: "film", t: "Render", b: "Seslendirme + kurgu birleşir; 30 saniyede dikey çıkar." },
      { icon: "share", t: "Yayınla", b: "TikTok, Reels, Shorts ve Meta Ads'e doğru oranda dağıt." },
    ],
    platformsTitle: "Doğru oran, her yere",
    platforms: ["TikTok", "Instagram Reels", "YouTube Shorts", "Meta Ads"],
    compareKicker: "Karşılaştır",
    compareH: ["Eski yol.", "Seelab yolu."],
    compareOld: { t: "Geleneksel UGC", rows: ["Video başına $300–600", "9 gün teslim", "Tek varyant, revizyon ücretli", "Lisans & telif karmaşası", "Ölçeklenmez"] },
    compareNew: { t: "Seelab ile", rows: ["Video başına sentler", "30 saniye render", "6 hook varyantı, sınırsız tekrar", "Telif tamamen senin", "Markaların ölçeğinde üret"] },
    tableKicker: "Detaylı karşılaştırma",
    tableH: ["Üç yol,", "tek tablo."],
    tableCols: ["UGC kreatör kirala", "Stüdyo çekimi", "Seelab"],
    tableRows: [
      { f: "Video başına maliyet", a: "$300–600", b: "$1.500+", c: "Sentler" },
      { f: "Teslim süresi", a: "5–9 gün", b: "2–4 hafta", c: "30 saniye" },
      { f: "Hook varyantı", a: "1 (ekstra ücret)", b: "1–2", c: "6+ tek tıkla" },
      { f: "Revizyon", a: "Ücretli, yavaş", b: "Pahalı, yeni çekim", c: "Sınırsız, anında" },
      { f: "Render öncesi hook skoru", a: "Yok", b: "Yok", c: "Var" },
      { f: "Telif & lisans", a: "Karmaşık", b: "Sözleşmeye bağlı", c: "Tamamen senin" },
      { f: "Dil & aksan", a: "Kreatöre bağlı", b: "Sınırlı", c: "Çoklu, tek panel" },
      { f: "Ölçeklenebilirlik", a: "Düşük", b: "Çok düşük", c: "Marka ölçeğinde" },
    ],
    promiseKicker: "Dürüst söz",
    promiseH: ["Aktörlerimiz kurgusal.", "İddialarımız değil."],
    promiseBody: "Seelab'ın aktörleri tamamen AI ile üretilen, kurgusal sunuculardır — gerçek bir kişiyi taklit etmez. Senaryonun ne söylediği sana kalmış; biz sadece onu inandırıcı bir UGC formatına sokarız.",
    promiseBullets: [
      "Aktörler gerçek bir kişiyi taklit etmez; kurgusal personalardır.",
    ],
    pricingKicker: "Fiyatlar",
    pricingH: ["Tek stüdyo.", "Dürüst fiyat."],
    plans: [
      { name: "Starter", price: "₺0", cad: "başlangıç", body: "İlk UGC reklamını denemek isteyen markalar için.", bullets: ["Ayda 5 video", "3 AI aktör", "Watermark'lı dışa aktarma", "Hook skoru"], cta: "Ücretsiz başla", featured: false },
      { name: "Creator", price: "₺1.490", cad: "/ay", body: "Sürekli reklam test eden DTC markası için tam stüdyo.", bullets: ["Sınırsız video", "Tüm AI aktörler", "ElevenLabs seslendirme", "Hook varyant & A/B test", "Watermark yok"], cta: "30 gün ücretsiz dene", featured: true },
      { name: "Brand", price: "₺5.900", cad: "/ay", body: "Ajans & çok markalı ekipler: paylaşılan kütüphane, roller.", bullets: ["Creator'daki her şey", "Marka kütüphanesi & roller", "Özel aktör eğitimi", "API & toplu üretim"], cta: "Bize ulaş", featured: false },
    ],
    faqKicker: "Merak edilenler",
    faqH: "Kısa cevaplar.",
    faq: [
      { q: "Denemek için API anahtarı gerekir mi?", a: "Hayır. Seelab örnek aktörler, senaryolar ve üretilmiş UGC reklamlarıyla demo modda açılır — hemen tıklayabilirsin." },
      { q: "Aktörler gerçek insan mı?", a: "Hayır. Seelab'ın aktörleri tamamen AI ile üretilen, kurgusal sunuculardır. Gerçek bir kişiyi taklit etmez; markana uygun bir persona seçer ve senaryonu o sunar." },
    ],
    finaleKicker: "Dene · 30 saniye",
    finaleH: ["Bir sonraki kazanan reklamını", "bugün sahneye koy."],
    finaleBody: "Önceden doldurulmuş canlı bir stüdyo demosunu gez — her ekran tıklanabilir. Kart yok, kayıt yok.",
    footTagline: "DTC markaları için AI UGC reklam stüdyosu.",
  },
  en: {
    nav: ["What it does", "How it works", "Pricing"], signin: "Sign in", demo: "Try the demo",
    badge: "AI UGC ad studio",
    h1a: "Shooting a UGC ad now takes", h1b: "30 seconds.", h1c: "No camera. No set. No influencer.",
    sub: "Seelab takes your script, casts a matching AI actor, and produces a vertical video where they deliver it like an authentic UGC ad. A whole DTC team's week of work, done in a few minutes.",
    cta1: "Make a UGC ad", cta2: "See what it looks like", note: "· no card · 30-second demo",
    proofAvatars: "300+ DTC brands make their ads in Seelab.",
    marqueeTitle: "Seelab performs every DTC category",
    marquee: ["Skincare", "Coffee", "Protein", "Phone cases", "Sleep", "Jewelry", "Outdoor", "Footwear", "Vitamins", "Candles", "Fragrance", "Accessories"],
    problemKicker: "The chaos",
    problemH: ["Shooting UGC is expensive.", "Creators reply late, shoots drag on for days."],
    problemBody: "Brief a creator, negotiate the rate, ship the product, wait for the shoot, ask for revisions, untangle the license... and you end up with one video. When you needed 30 hooks to test. Seelab collapses all of it into one panel and a few minutes.",
    problemStats: [
      { n: "$450", l: "creator fee per UGC video" },
      { n: "9 days", l: "average brief-to-delivery" },
      { n: "1", l: "video you get (when you need 30)" },
      { n: "40%", l: "of footage you can't use" },
    ],
    whatKicker: "What it does",
    whatH: ["A whole UGC team's work,", "in one panel, in seconds."],
    modules: [
      { t: "Script engine", b: "Describe your product; Seelab writes high-converting UGC scripts — hook, body and CTA, ready to shoot." },
      { t: "AI actor cast", b: "Cast an actor that fits your brand — Gen-Z vlogger, cozy mom, calm reviewer. Each with a distinct accent and energy." },
      { t: "Lifelike voiceover", b: "ElevenLabs voices turn the script into natural, emotive, breathing speech — never robotic." },
      { t: "Auto captions & cuts", b: "Punchy captions, jump cuts and b-roll are added automatically; every video lands on the TikTok beat." },
      { t: "Hook variants", b: "Spin 6 hook variants from one script, see hook scores, and A/B test the one that converts best." },
      { t: "One-click publishing", b: "Export at the right ratio for TikTok, Reels, Shorts and Meta Ads — distribute from one panel." },
    ],
    showcaseKicker: "UGC gallery",
    showcaseH: ["From script to ad,", "on one stage."],
    showcaseSub: "All made in demo mode — no real faces, no real video. Stylized actor cards, real hooks.",
    composerKicker: "Try it live",
    composerH: ["Cast an actor,", "watch the stage shift."],
    composerSub: "Tap an actor — your script stays the same, the presenter and energy change instantly. This is exactly how it works in production.",
    composerScript: "Script",
    composerCast: "Cast",
    composerHook: "I quit this serum for 3 weeks, then my skin revolted…",
    tryKicker: "Make your video",
    tryH: ["Type a product,", "watch the ad."],
    trySub: "Type a product, pick an AI actor and a hook style — the stage builds a custom UGC preview instantly. No real faces; everything is drawn in CSS.",
    tryProductLabel: "Product",
    tryProductPh: "e.g. GlowDrop vitamin-C serum",
    tryDefaultProduct: "GlowDrop serum",
    tryAvatarLabel: "AI actor",
    tryHookLabel: "Hook style",
    tryRender: "Preview ready",
    tryScenes: "Scenes",
    trySceneChips: ["Hook · 0–3s", "Product · 3–12s", "Proof · 12–22s", "CTA · 22–30s"],
    tryHookOptions: [
      { label: "Before/after", line: (p: string) => `I used ${p} for 2 weeks, watch the difference...` },
      { label: "Confession", line: (p: string) => `I'm not supposed to say this but ${p} changed everything.` },
      { label: "POV story", line: (p: string) => `POV: ${p} finally let you relax.` },
      { label: "Social proof", line: (p: string) => `My mom ordered ${p} the second she saw it.` },
    ],
    stepsKicker: "How it works",
    stepsH: ["Three steps.", "Thirty seconds."],
    steps: [
      { n: "01", t: "Script", b: "Paste your product or let Seelab write it. Hook, body, CTA — a UGC flow built to convert." },
      { n: "02", t: "Actor", b: "Cast an AI actor that fits your brand. You set the persona, accent and energy." },
      { n: "03", t: "Video", b: "Hit render. Voiceover, captions and cuts are automatic. A vertical ad in 30 seconds." },
    ],
    proof: [
      { big: "30s", l: "from script to ad", c: "Cast, render, download" },
      { big: "6.4%", l: "best hook CTR", c: "On ads made with Seelab" },
      { big: "$41K", l: "saved per year", c: "vs shoot costs at a typical DTC brand" },
    ],
    testimonialsKicker: "Loved by",
    testimonialsH: "Performance marketers love it.",
    testimonials: [
      { q: "We used to test 4 hooks a week, now it's 4 a day. Our winning ads come out of Seelab.", n: "Elif D.", r: "Growth Lead · GlowDrop", hue: "25", emoji: "💁‍♀️", metric: "+38% CTR" },
      { q: "We cut half our creator budget and 5x'd output volume. CTR didn't drop either.", n: "Marcus B.", r: "Performance Marketing · BrewOne", hue: "40", emoji: "🧔", metric: "−54% cost" },
      { q: "The hook score alone is worth it. We see what'll land before we even render.", n: "Sora K.", r: "Founder · DriftPillow", hue: "320", emoji: "👩‍🦳", metric: "9 days → 4 min" },
      { q: "We run 7 brands at the agency. Seelab ships 20 variants a week for each of them.", n: "Defne A.", r: "Creative Director · NorthPeak", hue: "300", emoji: "👩", metric: "20 variants/wk" },
      { q: "The before/after angle blew up for us. Our best ad of the week came from Seelab.", n: "Tom R.", r: "DTC Founder · Velour", hue: "15", emoji: "🧑‍🦰", metric: "6.1% CTR" },
      { q: "Localized TR + EN from one script in a click. It doubled our marketing reach.", n: "Yağmur S.", r: "Marketing · SoleMate", hue: "350", emoji: "🧑‍🦱", metric: "2 langs · 1 panel" },
    ],
    useKicker: "Who it's for",
    useH: ["One panel,", "every creative team."],
    useCases: [
      { icon: "store", t: "E-commerce brands", b: "Test dozens of hooks per SKU; push the winner to ad spend. UGC at catalog speed." },
      { icon: "building", t: "DTC brands", b: "Keep your brand voice, lock your actor cast, ship a fresh UGC wave for every launch." },
      { icon: "briefcase", t: "Performance agencies", b: "Run many brands from one panel; scale with a shared library, roles and batch render." },
      { icon: "smartphone", t: "App & SaaS", b: "Turn feature demos into UGC; export vertical promos for the App Store and Reels." },
    ],
    avatarsKicker: "Cast & hook styles",
    avatarsH: ["Eight actors,", "endless stages."],
    avatarsSub: "Each actor has a distinct persona, accent and energy — all AI-generated, fictional. Pick a hook style, build your cast.",
    hookStyles: ["Before/after", "POV story", "Confession", "Social proof", "Unboxing", "Comparison", "List / 3 reasons", "Q&A"],
    gallery: [
      { name: "Mia", emoji: "💁‍♀️", hue: "25", tag: "Gen-Z vlogger", score: 91 },
      { name: "Deniz", emoji: "🧑‍🦱", hue: "40", tag: "TR influencer", score: 88 },
      { name: "Theo", emoji: "🧔", hue: "320", tag: "Tech reviewer", score: 86 },
      { name: "Lina", emoji: "👩", hue: "350", tag: "Lifestyle mom", score: 89 },
      { name: "Kai", emoji: "🧑‍🦰", hue: "15", tag: "Fitness coach", score: 84 },
      { name: "Sora", emoji: "👩‍🦳", hue: "300", tag: "Beauty creator", score: 92 },
      { name: "Eda", emoji: "👱‍♀️", hue: "55", tag: "Foodie host", score: 87 },
      { name: "Ren", emoji: "🧑", hue: "280", tag: "Minimalist tech", score: 90 },
    ],
    flowKicker: "The flow",
    flowH: ["Enter a product,", "hit publish."],
    flowSteps: [
      { icon: "pen", t: "Product / Script", b: "Paste your product; Seelab writes hook + body + CTA." },
      { icon: "users", t: "Cast an actor", b: "Pick the AI actor that fits your brand." },
      { icon: "layout", t: "Scenes", b: "B-roll, cut rhythm and punchy captions arrange themselves." },
      { icon: "film", t: "Render", b: "Voiceover + edit combine; a vertical lands in 30 seconds." },
      { icon: "share", t: "Publish", b: "Distribute to TikTok, Reels, Shorts and Meta Ads at the right ratio." },
    ],
    platformsTitle: "Right ratio, everywhere",
    platforms: ["TikTok", "Instagram Reels", "YouTube Shorts", "Meta Ads"],
    compareKicker: "Compare",
    compareH: ["The old way.", "The Seelab way."],
    compareOld: { t: "Traditional UGC", rows: ["$300–600 per video", "9-day delivery", "One variant, paid revisions", "License & rights tangle", "Doesn't scale"] },
    compareNew: { t: "With Seelab", rows: ["Cents per video", "30-second render", "6 hook variants, unlimited reruns", "Rights are fully yours", "Generate at brand scale"] },
    tableKicker: "Detailed comparison",
    tableH: ["Three ways,", "one table."],
    tableCols: ["Hire a UGC creator", "Studio shoot", "Seelab"],
    tableRows: [
      { f: "Cost per video", a: "$300–600", b: "$1,500+", c: "Cents" },
      { f: "Delivery time", a: "5–9 days", b: "2–4 weeks", c: "30 seconds" },
      { f: "Hook variants", a: "1 (extra fee)", b: "1–2", c: "6+ in one click" },
      { f: "Revisions", a: "Paid, slow", b: "Costly, reshoot", c: "Unlimited, instant" },
      { f: "Pre-render hook score", a: "None", b: "None", c: "Yes" },
      { f: "Rights & license", a: "Tangled", b: "Contract-bound", c: "Fully yours" },
      { f: "Languages & accents", a: "Creator-dependent", b: "Limited", c: "Multiple, one panel" },
      { f: "Scalability", a: "Low", b: "Very low", c: "At brand scale" },
    ],
    promiseKicker: "The honest promise",
    promiseH: ["Our actors are fictional.", "Our claims aren't."],
    promiseBody: "Seelab's actors are fully AI-generated, fictional presenters — they don't impersonate a real person. What your script says is up to you; we just put it in a believable UGC format.",
    promiseBullets: [
      "Actors never impersonate a real person; they're fictional personas.",
    ],
    pricingKicker: "Pricing",
    pricingH: ["One studio.", "Honest pricing."],
    plans: [
      { name: "Starter", price: "$0", cad: "to start", body: "For brands trying their first UGC ad.", bullets: ["5 videos / mo", "3 AI actors", "Watermarked export", "Hook score"], cta: "Start free", featured: false },
      { name: "Creator", price: "$49", cad: "/ mo", body: "The full studio for a DTC brand always testing ads.", bullets: ["Unlimited videos", "All AI actors", "ElevenLabs voiceover", "Hook variants & A/B test", "No watermark"], cta: "Try free for 30 days", featured: true },
      { name: "Brand", price: "$199", cad: "/ mo", body: "Agencies & multi-brand teams: shared library, roles.", bullets: ["Everything in Creator", "Brand library & roles", "Custom actor training", "API & batch generation"], cta: "Talk to us", featured: false },
    ],
    faqKicker: "Good to know",
    faqH: "The short answers.",
    faq: [
      { q: "Do I need API keys to try it?", a: "No. Seelab boots in demo mode with sample actors, scripts and generated UGC ads — click around immediately." },
      { q: "Are the actors real people?", a: "No. Seelab's actors are fully AI-generated, fictional presenters. They don't impersonate a real person; you pick a persona that fits your brand and they deliver your script." },
    ],
    finaleKicker: "Try it · 30 seconds",
    finaleH: ["Put your next winning ad", "on the stage today."],
    finaleBody: "Take a live studio demo for a spin — pre-loaded, every screen interactive. No card, no signup.",
    footTagline: "The AI UGC ad studio for DTC brands.",
  },
};

/* ── Hero illustration: a fan of actor cards mid-render ──────────────────── */
function ActorFan({ lang }: { lang: "tr" | "en" }) {
  const t = {
    tr: { rendering: "Render ediliyor", ready: "Hazır", hook: "Hook skoru" },
    en: { rendering: "Rendering", ready: "Ready", hook: "Hook score" },
  }[lang];
  const hooks = {
    tr: ["Bu serumu 3 hafta bıraktım, sonra...", "Annem bunu görünce sipariş verdi.", "Kahveni 10 saniyede demle."],
    en: ["I quit this serum for 3 weeks, then…", "My mom ordered this instantly.", "Brew coffee in 10 seconds."],
  }[lang];
  return (
    <div className="relative mx-auto h-[460px] w-full max-w-md sm:h-[520px]">
      {/* back card */}
      <div className="absolute right-2 top-6 w-[150px] rotate-6 floaty" style={{ animationDelay: "1.2s" }}>
        <ActorCard hue="40" emoji="👩" hook={hooks[1]} duration="0:21" score={90} actor="Lina" playable={false} className="shadow-pop ring-1 ring-border" />
      </div>
      {/* mid card */}
      <div className="absolute left-1 top-16 w-[150px] -rotate-6 floaty">
        <ActorCard hue="320" emoji="🧔" hook={hooks[2]} duration="0:19" score={86} actor="Theo" playable={false} className="shadow-pop ring-1 ring-border" />
      </div>
      {/* front card — live render */}
      <div className="absolute bottom-0 left-1/2 w-[185px] -translate-x-1/2 rotate-1 floaty" style={{ animationDelay: "0.6s" }}>
        <div className="glow rounded-2xl">
          <ActorCard hue="25" emoji="💁‍♀️" hook={hooks[0]} duration="0:24" score={94} actor="Mia" className="shadow-pop ring-1 ring-border" />
        </div>
      </div>
      {/* float chips */}
      <div className="absolute -left-1 top-2 hidden rounded-xl border border-border bg-card px-3 py-2 shadow-pop sm:block floaty" style={{ animationDelay: "0.3s" }}>
        <p className="flex items-center gap-1.5 text-xs font-medium"><span className="grid h-4 w-4 place-items-center rounded-full bg-success text-success-foreground"><Check className="h-3 w-3" /></span> {t.ready}</p>
      </div>
      <div className="absolute -right-1 bottom-16 hidden rounded-xl border border-border bg-card px-3 py-2 shadow-pop sm:block floaty" style={{ animationDelay: "0.9s" }}>
        <p className="flex items-center gap-1.5 text-xs font-medium"><Zap className="h-3.5 w-3.5 text-primary" /> {t.hook} <span className="font-bold text-primary tabular-nums">94</span></p>
      </div>
    </div>
  );
}

const useCaseIcons = { store: Store, building: Building2, briefcase: Briefcase, smartphone: Smartphone } as const;
const flowIcons = { pen: PenLine, users: UsersRound, layout: Layout, film: Film, share: Share2 } as const;

export default function SeelabLanding() {
  const { lang } = useLang();
  const c = content[lang];
  const [open, setOpen] = useState<number | null>(0);
  const [castIdx, setCastIdx] = useState(0);

  // ── Interactive "Make your video" demo state ─────────────────────────────
  const [product, setProduct] = useState("");
  const [tryAvatar, setTryAvatar] = useState(0);
  const [tryHook, setTryHook] = useState(0);
  const productLabel = product.trim() || c.tryDefaultProduct;
  const tryCast = [
    { name: "Mia", emoji: "💁‍♀️", hue: "25", score: 94 },
    { name: "Deniz", emoji: "🧑‍🦱", hue: "40", score: 88 },
    { name: "Theo", emoji: "🧔", hue: "320", score: 86 },
    { name: "Sora", emoji: "👩‍🦳", hue: "300", score: 92 },
  ];
  const tryActor = tryCast[tryAvatar];
  const tryLine = c.tryHookOptions[tryHook].line(productLabel);

  const cast = [
    { name: "Mia", emoji: "💁‍♀️", hue: "25", persona: lang === "tr" ? "Enerjik Gen-Z vlogger" : "Energetic Gen-Z vlogger", score: 94 },
    { name: "Lina", emoji: "👩", hue: "40", persona: lang === "tr" ? "Sıcak anne / lifestyle" : "Cozy mom / lifestyle", score: 89 },
    { name: "Theo", emoji: "🧔", hue: "320", persona: lang === "tr" ? "Sakin tech reviewer" : "Calm tech reviewer", score: 86 },
    { name: "Sora", emoji: "👩‍🦳", hue: "300", persona: lang === "tr" ? "Estetik beauty creator" : "Aesthetic beauty creator", score: 92 },
  ];
  const active = cast[castIdx];

  const showcase = [
    { hue: "25", emoji: "💁‍♀️", hook: lang === "tr" ? "Bunu söylememem gerekiyor ama..." : "I'm not supposed to say this but…", actor: "Mia", d: "0:28", s: 88 },
    { hue: "40", emoji: "👩", hook: lang === "tr" ? "Annem bunu görünce sipariş verdi." : "My mom ordered this instantly.", actor: "Lina", d: "0:21", s: 90 },
    { hue: "320", emoji: "🧔", hook: lang === "tr" ? "3 kılıf denedim, biri kaldı." : "Tried 3 cases, one survived.", actor: "Theo", d: "0:26", s: 85 },
    { hue: "350", emoji: "🧑‍🦱", hook: lang === "tr" ? "POV: nihayet 7 saat uyuyorsun." : "POV: you finally sleep 7 hours.", actor: "Deniz", d: "0:23", s: 87 },
    { hue: "15", emoji: "🧑‍🦰", hook: lang === "tr" ? "Kahveni 10 saniyede demle." : "Brew coffee in 10 seconds.", actor: "Kai", d: "0:19", s: 91 },
    { hue: "300", emoji: "👩‍🦳", hook: lang === "tr" ? "Bu serumu 3 hafta bıraktım." : "I quit this serum for 3 weeks.", actor: "Sora", d: "0:24", s: 94 },
  ];

  return (
    <div className="min-h-dvh">
      {/* ── Nav ─────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center px-5 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2.5"><LogoMark className="h-8 w-8" /><span className="font-display text-lg font-bold tracking-tight">Seelab</span></Link>
          <nav className="ml-auto hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            <a href="#what" className="hover:text-foreground transition-colors">{c.nav[0]}</a>
            <a href="#steps" className="hover:text-foreground transition-colors">{c.nav[1]}</a>
            {SHOW_UNVERIFIED && <a href="#pricing" className="hover:text-foreground transition-colors">{c.nav[2]}</a>}
          </nav>
          <div className="ml-auto flex items-center gap-2 md:ml-7">
            <LanguageToggle className="mr-1" />
            <Link href="/login" className="hidden px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground sm:inline-flex">{c.signin}</Link>
            <Link href="/signup" className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-[13px] font-medium text-background transition hover:opacity-90">{c.demo} <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </div>
        </div>
      </header>

      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10" style={{ background: "var(--grad-hero)", opacity: 0.7 }} />
        <span className="blob -left-24 -top-20 -z-10 h-96 w-96 bg-primary/30 drift" aria-hidden />
        <span className="blob right-1/4 top-32 -z-10 h-72 w-72 drift" aria-hidden style={{ background: "color-mix(in oklch, var(--color-serif) 30%, transparent)", animationDelay: "2s" }} />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:py-24">
          <div>
            <p className="rise label-mono inline-flex items-center gap-2 text-primary"><span className="h-px w-7 bg-primary" /> {c.badge}</p>
            <h1 className="rise mt-6 font-display text-[clamp(40px,6.5vw,76px)] font-bold leading-[0.96] tracking-tight" style={{ animationDelay: "0.08s" }}>
              {c.h1a} <span className="hl-primary">{c.h1b}</span><br />
              <span className="display-accent">{c.h1c}</span>
            </h1>
            <p className="rise mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: "0.18s" }}>{c.sub}</p>
            <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.28s" }}>
              <Link href="/signup" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-[15px] font-medium text-primary-foreground shadow-sm shadow-primary/25 transition hover:opacity-90">{c.cta1} <ArrowRight className="h-4 w-4" /></Link>
              <a href="#showcase" className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium text-foreground ring-1 ring-border transition hover:bg-muted">{c.cta2}</a>
              <span className="hidden self-center label-mono text-muted-foreground sm:inline">{c.note}</span>
            </div>
            <div className="rise mt-9 flex items-center gap-3 text-sm text-muted-foreground" style={{ animationDelay: "0.38s" }}>
              <div className="flex -space-x-2">
                {["💁‍♀️", "🧔", "👩", "🧑‍🦰", "👩‍🦳"].map((e, k) => (
                  <span key={k} className="grid h-7 w-7 place-items-center rounded-full text-sm ring-2 ring-background" style={{ background: `oklch(${82 - k * 4}% 0.1 ${25 + k * 60})` }}>{e}</span>
                ))}
              </div>
              <span>{c.proofAvatars}</span>
            </div>
          </div>
          <div className="rise" style={{ animationDelay: "0.3s" }}><ActorFan lang={lang} /></div>
        </div>
      </section>

      {/* ── Marquee ─────────────────────────────────────────────────── */}
      <section className="overflow-hidden border-y border-border py-7">
        <p className="label-mono mb-4 text-center text-muted-foreground">{c.marqueeTitle}</p>
        <div className="marquee gap-10">
          {[...c.marquee, ...c.marquee].map((it, i) => (
            <span key={i} className="display-accent whitespace-nowrap px-2 text-2xl text-muted-foreground/70">{it}<span className="ml-10 text-primary">·</span></span>
          ))}
        </div>
      </section>

      {/* ── Problem ─────────────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1fr_1.05fr] lg:px-8">
          <div>
            <p className="label-mono inline-flex items-center gap-2 text-primary"><span className="h-px w-7 bg-primary" /> {c.problemKicker}</p>
            <h2 className="mt-4 font-display text-[clamp(30px,4.5vw,52px)] font-bold leading-[1.02] tracking-tight">{c.problemH[0]} <span className="display-accent">{c.problemH[1]}</span></h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">{c.problemBody}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:gap-4">
            {SHOW_UNVERIFIED && c.problemStats.map((s, i) => (
              <div key={s.l} className="rounded-3xl bg-card p-6 shadow-soft ring-1 ring-border" style={{ transform: `rotate(${i % 2 ? 1.4 : -1.4}deg)` }}>
                <p className="font-display text-[40px] font-bold leading-none tabular-nums text-primary">{s.n}</p>
                <p className="mt-2 text-[13px] text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Modules ─────────────────────────────────────────────────── */}
      <section id="what" className="border-t border-border bg-muted/40 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="max-w-2xl">
            <p className="label-mono inline-flex items-center gap-2 text-primary"><span className="h-px w-7 bg-primary" /> {c.whatKicker}</p>
            <h2 className="mt-4 font-display text-[clamp(30px,4.5vw,52px)] font-bold leading-[1.02] tracking-tight">{c.whatH[0]} <span className="display-accent">{c.whatH[1]}</span></h2>
          </div>
          <div className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {c.modules.map((mod, i) => {
              const Icon = moduleIcons[i];
              return (
                <article key={mod.t} className="group rounded-3xl bg-card p-7 shadow-soft ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-pop">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-primary/10 text-primary transition group-hover:scale-110"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-5 text-lg font-bold tracking-tight">{mod.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{mod.b}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── UGC showcase ────────────────────────────────────────────── */}
      <section id="showcase" className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <p className="label-mono inline-flex items-center justify-center gap-2 text-primary"><Clapperboard className="h-3 w-3" /> {c.showcaseKicker}</p>
            <h2 className="mt-4 font-display text-[clamp(30px,4.5vw,52px)] font-bold leading-[1.02] tracking-tight">{c.showcaseH[0]} <span className="display-accent">{c.showcaseH[1]}</span></h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.showcaseSub}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {showcase.map((x, i) => (
              <div key={i} className="transition-transform duration-300 hover:-translate-y-1.5" style={{ transform: `translateY(${i % 2 ? 14 : 0}px)` }}>
                <ActorCard hue={x.hue} emoji={x.emoji} hook={x.hook} actor={x.actor} duration={x.d} score={x.s} className="shadow-soft ring-1 ring-border hover:shadow-pop" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Live composer (interactive) ─────────────────────────────── */}
      <section className="border-t border-border py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <p className="label-mono inline-flex items-center justify-center gap-2 text-primary"><Sparkles className="h-3 w-3" /> {c.composerKicker}</p>
            <h2 className="mt-4 font-display text-[clamp(28px,4.5vw,48px)] font-bold leading-[1.04] tracking-tight">{c.composerH[0]} <span className="display-accent">{c.composerH[1]}</span></h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.composerSub}</p>
          </div>
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            {/* controls */}
            <div className="space-y-5">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <p className="label-mono mb-2 flex items-center gap-2 text-muted-foreground"><ScrollText className="h-3.5 w-3.5" /> {c.composerScript}</p>
                <p className="text-[15px] font-semibold leading-relaxed">“{c.composerHook}”</p>
              </div>
              <div>
                <p className="label-mono mb-3 flex items-center gap-2 text-muted-foreground"><UsersRound className="h-3.5 w-3.5" /> {c.composerCast}</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {cast.map((a, i) => (
                    <button
                      key={a.name}
                      onClick={() => setCastIdx(i)}
                      aria-pressed={castIdx === i}
                      className={cn(
                        "flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-center transition-all",
                        castIdx === i ? "border-primary bg-primary/5 shadow-pop" : "border-border bg-card hover:bg-muted",
                      )}
                    >
                      <span className="grid h-12 w-12 place-items-center rounded-full text-2xl" style={{ background: `linear-gradient(140deg, oklch(88% 0.09 ${a.hue}), oklch(70% 0.16 ${Number(a.hue) + 290}))` }}>{a.emoji}</span>
                      <span className="text-xs font-semibold">{a.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {/* live preview card */}
            <div className="mx-auto w-full max-w-[230px]">
              <div className="glow rounded-2xl">
                <ActorCard
                  key={active.name}
                  hue={active.hue} emoji={active.emoji} hook={c.composerHook}
                  actor={active.name} duration="0:24" score={active.score}
                  className="animate-float-up shadow-pop ring-1 ring-border"
                />
              </div>
              <p className="mt-3 text-center text-sm text-muted-foreground">{active.name} · {active.persona}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Interactive demo: Make your video ───────────────────────── */}
      <section className="border-t border-border bg-muted/40 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <p className="label-mono inline-flex items-center justify-center gap-2 text-primary"><Wand2 className="h-3 w-3" /> {c.tryKicker}</p>
            <h2 className="mt-4 font-display text-[clamp(28px,4.5vw,48px)] font-bold leading-[1.04] tracking-tight">{c.tryH[0]} <span className="display-accent">{c.tryH[1]}</span></h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.trySub}</p>
          </div>
          <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            {/* controls */}
            <div className="space-y-6">
              {/* product input */}
              <div>
                <label className="label-mono mb-2 flex items-center gap-2 text-muted-foreground"><Type className="h-3.5 w-3.5" /> {c.tryProductLabel}</label>
                <div className="flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3 shadow-soft focus-within:ring-2 focus-within:ring-primary/40">
                  <Wand2 className="h-4 w-4 shrink-0 text-primary" />
                  <input
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    placeholder={c.tryProductPh}
                    className="w-full bg-transparent text-[15px] outline-none placeholder:text-muted-foreground/70"
                  />
                </div>
              </div>
              {/* avatar pick */}
              <div>
                <p className="label-mono mb-3 flex items-center gap-2 text-muted-foreground"><UsersRound className="h-3.5 w-3.5" /> {c.tryAvatarLabel}</p>
                <div className="grid grid-cols-4 gap-3">
                  {tryCast.map((a, i) => (
                    <button
                      key={a.name}
                      onClick={() => setTryAvatar(i)}
                      aria-pressed={tryAvatar === i}
                      className={cn(
                        "flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-center transition-all",
                        tryAvatar === i ? "border-primary bg-primary/5 shadow-pop" : "border-border bg-card hover:bg-muted",
                      )}
                    >
                      <span className="grid h-12 w-12 place-items-center rounded-full text-2xl" style={{ background: `linear-gradient(140deg, oklch(88% 0.09 ${a.hue}), oklch(70% 0.16 ${Number(a.hue) + 290}))` }}>{a.emoji}</span>
                      <span className="text-xs font-semibold">{a.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              {/* hook style pick */}
              <div>
                <p className="label-mono mb-3 flex items-center gap-2 text-muted-foreground"><Zap className="h-3.5 w-3.5" /> {c.tryHookLabel}</p>
                <div className="flex flex-wrap gap-2">
                  {c.tryHookOptions.map((h, i) => (
                    <button
                      key={h.label}
                      onClick={() => setTryHook(i)}
                      aria-pressed={tryHook === i}
                      className={cn(
                        "rounded-full border px-4 py-2 text-[13px] font-medium transition-all",
                        tryHook === i ? "border-primary bg-primary text-primary-foreground shadow-sm shadow-primary/25" : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      {h.label}
                    </button>
                  ))}
                </div>
              </div>
              {/* scene chips */}
              <div>
                <p className="label-mono mb-3 flex items-center gap-2 text-muted-foreground"><Clapperboard className="h-3.5 w-3.5" /> {c.tryScenes}</p>
                <div className="flex flex-wrap gap-2">
                  {c.trySceneChips.map((s, i) => (
                    <span key={s} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-[12px] text-muted-foreground">
                      <span className="grid h-4 w-4 place-items-center rounded-full bg-primary/10 text-[9px] font-bold text-primary tabular-nums">{i + 1}</span>{s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {/* phone-mockup preview */}
            <div className="mx-auto w-full max-w-[270px]">
              <div className="relative rounded-[2.4rem] border-[6px] border-foreground/85 bg-foreground/85 p-1.5 shadow-pop">
                <span className="absolute left-1/2 top-2.5 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-background/30" />
                <div className="glow overflow-hidden rounded-[1.9rem]">
                  <ActorCard
                    key={`${tryActor.name}-${tryHook}`}
                    hue={tryActor.hue} emoji={tryActor.emoji} hook={tryLine}
                    actor={tryActor.name} duration="0:30" score={tryActor.score}
                    className="animate-float-up"
                    playable={false}
                  />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-success text-success-foreground"><Check className="h-3 w-3" /></span>
                {c.tryRender} · {tryActor.name}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Use cases / personas ────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="label-mono inline-flex items-center gap-2 text-primary"><span className="h-px w-7 bg-primary" /> {c.useKicker}</p>
            <h2 className="mt-4 font-display text-[clamp(28px,4.5vw,48px)] font-bold leading-[1.04] tracking-tight">{c.useH[0]} <span className="display-accent">{c.useH[1]}</span></h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.useCases.map((u) => {
              const Icon = useCaseIcons[u.icon as keyof typeof useCaseIcons];
              return (
                <article key={u.t} className="group rounded-3xl bg-card p-7 shadow-soft ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-pop">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary transition group-hover:scale-110"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-5 text-base font-bold tracking-tight">{u.t}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{u.b}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── AI avatars & hook styles gallery ────────────────────────── */}
      <section className="border-t border-border bg-muted/40 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <p className="label-mono inline-flex items-center justify-center gap-2 text-primary"><UsersRound className="h-3 w-3" /> {c.avatarsKicker}</p>
            <h2 className="mt-4 font-display text-[clamp(28px,4.5vw,48px)] font-bold leading-[1.04] tracking-tight">{c.avatarsH[0]} <span className="display-accent">{c.avatarsH[1]}</span></h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.avatarsSub}</p>
          </div>
          {/* hook-style chips */}
          <div className="mb-10 flex flex-wrap justify-center gap-2.5">
            {c.hookStyles.map((h, i) => (
              <span key={h} className={cn("inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium", i === 0 ? "bg-primary text-primary-foreground shadow-sm shadow-primary/25" : "bg-card text-muted-foreground ring-1 ring-border")}>
                <Zap className="h-3 w-3" /> {h}
              </span>
            ))}
          </div>
          {/* avatar cards */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {c.gallery.map((g) => (
              <div key={g.name} className="group rounded-2xl bg-card p-3 text-center shadow-soft ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-pop">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full text-3xl transition-transform duration-500 group-hover:scale-110" style={{ background: `linear-gradient(140deg, oklch(86% 0.1 ${g.hue}), oklch(64% 0.18 ${Number(g.hue) + 290}))` }}>{g.emoji}</span>
                <p className="mt-3 text-sm font-bold tracking-tight">{g.name}</p>
                <p className="text-[11px] text-muted-foreground">{g.tag}</p>
                <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary"><Zap className="h-2.5 w-2.5" />{g.score}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Workflow deep-dive + platforms strip ────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="mb-14 text-center">
            <p className="label-mono inline-flex items-center justify-center gap-2 text-primary"><GitBranch className="h-3 w-3" /> {c.flowKicker}</p>
            <h2 className="mt-4 font-display text-[clamp(28px,4.5vw,48px)] font-bold leading-[1.04] tracking-tight">{c.flowH[0]} <span className="display-accent">{c.flowH[1]}</span></h2>
          </div>
          <div className="relative grid gap-4 md:grid-cols-5">
            <div className="pointer-events-none absolute left-0 right-0 top-[34px] hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent md:block" />
            {c.flowSteps.map((s, i) => {
              const Icon = flowIcons[s.icon as keyof typeof flowIcons];
              return (
                <div key={s.t} className="relative rounded-3xl bg-card p-6 text-center shadow-soft ring-1 ring-border">
                  <span className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary ring-4 ring-background"><Icon className="h-6 w-6" /></span>
                  <p className="mt-2 font-display text-xs font-bold uppercase tracking-[0.18em] text-primary/40 tabular-nums">0{i + 1}</p>
                  <h3 className="mt-1 text-sm font-bold tracking-tight">{s.t}</h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">{s.b}</p>
                </div>
              );
            })}
          </div>
          {/* platforms strip */}
          <div className="mt-12 flex flex-col items-center gap-5 rounded-3xl bg-card p-7 shadow-soft ring-1 ring-border sm:flex-row sm:justify-between">
            <p className="inline-flex items-center gap-2 text-sm font-semibold"><Share2 className="h-4 w-4 text-primary" /> {c.platformsTitle}</p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {c.platforms.map((p) => (
                <span key={p} className="inline-flex items-center gap-1.5 rounded-full bg-muted px-4 py-2 text-[13px] font-semibold ring-1 ring-border">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary pulse-dot" /> {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Steps ───────────────────────────────────────────────────── */}
      <section id="steps" className="border-y border-border bg-muted/40 py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="mb-14 text-center">
            <p className="label-mono inline-flex items-center justify-center gap-2 text-primary"><span className="h-px w-7 bg-primary" /> {c.stepsKicker}</p>
            <h2 className="mt-4 font-display text-[clamp(28px,4.5vw,48px)] font-bold leading-[1.04] tracking-tight">{c.stepsH[0]} <span className="display-accent">{c.stepsH[1]}</span></h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {c.steps.map((s, i) => (
              <div key={s.n} className="relative rounded-3xl bg-card p-7 shadow-soft ring-1 ring-border">
                <span className="font-display text-5xl font-bold tracking-tight text-primary/25 tabular-nums">{s.n}</span>
                <h3 className="mt-3 text-lg font-bold tracking-tight">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.b}</p>
                {i < c.steps.length - 1 && <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-primary/40 md:block" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Proof ───────────────────────────────────────────────────── */}
      {SHOW_UNVERIFIED && <section className="border-b border-border bg-card py-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3 lg:px-8">
          {c.proof.map((p) => (
            <div key={p.l}>
              <p className="font-display text-[64px] font-bold leading-none tracking-tight text-primary">{p.big}</p>
              <p className="mt-2 text-sm font-medium">{p.l}</p>
              <p className="mt-1 text-xs text-muted-foreground">{p.c}</p>
            </div>
          ))}
        </div>
      </section>}

      {/* ── Testimonials ────────────────────────────────────────────── */}
      {SHOW_UNVERIFIED && <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="mb-12 text-center">
            <p className="label-mono inline-flex items-center justify-center gap-2 text-primary"><Star className="h-3 w-3 fill-current" /> {c.testimonialsKicker}</p>
            <h2 className="mt-3 font-display text-[clamp(26px,4vw,44px)] font-bold tracking-tight">{c.testimonialsH}</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {c.testimonials.map((tm) => (
              <figure key={tm.n} className="flex flex-col rounded-3xl bg-card p-7 shadow-soft ring-1 ring-border">
                <div className="flex items-center justify-between">
                  <Quote className="h-6 w-6 text-primary/40" />
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary tabular-nums">{tm.metric}</span>
                </div>
                <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed">{tm.q}</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full text-base" style={{ background: `linear-gradient(140deg, oklch(87% 0.1 ${tm.hue}), oklch(66% 0.18 ${Number(tm.hue) + 290}))` }}>{tm.emoji}</span>
                  <div>
                    <p className="text-sm font-semibold">{tm.n}</p>
                    <p className="text-xs text-muted-foreground">{tm.r}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>}

      {/* ── Comparison ──────────────────────────────────────────────── */}
      {SHOW_UNVERIFIED && <section className="px-5 pb-8 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <p className="label-mono inline-flex items-center justify-center gap-2 text-primary"><span className="h-px w-7 bg-primary" /> {c.compareKicker}</p>
            <h2 className="mt-3 font-display text-[clamp(26px,4vw,44px)] font-bold tracking-tight">{c.compareH[0]} <span className="display-accent">{c.compareH[1]}</span></h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-card p-7 shadow-soft ring-1 ring-border">
              <p className="text-sm font-bold text-muted-foreground">{c.compareOld.t}</p>
              <ul className="mt-4 space-y-3">
                {c.compareOld.rows.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm text-muted-foreground"><Minus className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/60" />{r}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl p-7 text-primary-foreground shadow-pop" style={{ background: "var(--grad-brand)" }}>
              <p className="text-sm font-bold text-white/80">{c.compareNew.t}</p>
              <ul className="mt-4 space-y-3">
                {c.compareNew.rows.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm text-white"><Check className="mt-0.5 h-4 w-4 shrink-0" />{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>}

      {/* ── Detailed comparison table ───────────────────────────────── */}
      {SHOW_UNVERIFIED && <section className="px-5 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <p className="label-mono inline-flex items-center justify-center gap-2 text-primary"><span className="h-px w-7 bg-primary" /> {c.tableKicker}</p>
            <h2 className="mt-3 font-display text-[clamp(26px,4vw,44px)] font-bold tracking-tight">{c.tableH[0]} <span className="display-accent">{c.tableH[1]}</span></h2>
          </div>
          <div className="overflow-hidden rounded-3xl bg-card shadow-soft ring-1 ring-border">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-5 py-4 text-left text-[13px] font-semibold text-muted-foreground" />
                    <th className="px-5 py-4 text-center text-[13px] font-semibold text-muted-foreground">{c.tableCols[0]}</th>
                    <th className="px-5 py-4 text-center text-[13px] font-semibold text-muted-foreground">{c.tableCols[1]}</th>
                    <th className="px-5 py-4 text-center">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[13px] font-bold text-primary-foreground"><LogoMark className="h-3.5 w-3.5" /> {c.tableCols[2]}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {c.tableRows.map((r, i) => (
                    <tr key={r.f} className={cn("border-b border-border/60", i % 2 ? "bg-muted/30" : "")}>
                      <td className="px-5 py-3.5 text-left font-medium">{r.f}</td>
                      <td className="px-5 py-3.5 text-center text-muted-foreground">{r.a}</td>
                      <td className="px-5 py-3.5 text-center text-muted-foreground">{r.b}</td>
                      <td className="px-5 py-3.5 text-center">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-foreground"><Check className="h-3.5 w-3.5 text-success" />{r.c}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>}

      {/* ── Promise (inverted) ──────────────────────────────────────── */}
      <section className="px-5 py-8 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-sidebar p-10 text-sidebar-foreground lg:p-16">
          <span className="blob -right-20 -top-20 h-72 w-72 bg-primary/40 drift" aria-hidden />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <p className="label-mono inline-flex items-center gap-2 text-sidebar-muted"><span className="h-px w-7 bg-primary" /> {c.promiseKicker}</p>
              <h2 className="mt-4 font-display text-[clamp(28px,4vw,48px)] font-bold leading-[1.04] tracking-tight">{c.promiseH[0]} <span className="display-accent" style={{ color: "var(--color-serif)" }}>{c.promiseH[1]}</span></h2>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-sidebar-muted">{c.promiseBody}</p>
            </div>
            <ul className="space-y-3">
              {c.promiseBullets.map((b) => (
                <li key={b} className="flex gap-3 rounded-2xl bg-white/[0.05] px-4 py-3.5 ring-1 ring-white/10"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><p className="text-[13.5px] leading-relaxed text-sidebar-foreground/85">{b}</p></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Pricing ─────────────────────────────────────────────────── */}
      {SHOW_UNVERIFIED && <section id="pricing" className="py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <p className="label-mono text-primary">{c.pricingKicker}</p>
            <h2 className="mt-3 font-display text-[clamp(28px,4.5vw,48px)] font-bold leading-[1.04] tracking-tight">{c.pricingH[0]} <span className="display-accent">{c.pricingH[1]}</span></h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {c.plans.map((p) => (
              <article key={p.name} className={cn("relative rounded-3xl p-7 lg:p-8", p.featured ? "bg-sidebar text-sidebar-foreground shadow-pop" : "bg-card ring-1 ring-border shadow-soft")}>
                {p.featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary-foreground">{lang === "tr" ? "Önerilen" : "Recommended"}</span>}
                <p className={cn("label-mono", p.featured ? "text-sidebar-muted" : "text-muted-foreground")}>{p.name}</p>
                <p className="mt-3 flex items-end gap-1"><span className="font-display text-5xl font-bold leading-none tracking-tight">{p.price}</span><span className={cn("pb-1.5 text-[13px]", p.featured ? "text-sidebar-muted" : "text-muted-foreground")}>{p.cad}</span></p>
                <p className={cn("mt-3 text-[13px] leading-relaxed", p.featured ? "text-sidebar-foreground/75" : "text-muted-foreground")}>{p.body}</p>
                <ul className="mt-6 space-y-2.5">
                  {p.bullets.map((b) => <li key={b} className="flex items-start gap-2 text-[13px]"><Check className={cn("mt-0.5 h-4 w-4 shrink-0", p.featured ? "text-primary" : "text-success")} />{b}</li>)}
                </ul>
                <Link href="/signup" className={cn("mt-7 inline-flex w-full items-center justify-center rounded-full px-4 py-2.5 text-[13px] font-medium transition", p.featured ? "bg-primary text-primary-foreground hover:opacity-90" : "ring-1 ring-border hover:bg-muted")}>{p.cta}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>}

      {/* ── FAQ ─────────────────────────────────────────────────────── */}
      <section className="border-y border-border bg-muted/40 py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <div className="mb-10 text-center">
            <p className="label-mono text-primary">{c.faqKicker}</p>
            <h2 className="mt-3 font-display text-[clamp(26px,4vw,42px)] font-bold tracking-tight">{c.faqH}</h2>
          </div>
          <ul className="space-y-2.5">
            {c.faq.map((item, i) => (
              <li key={item.q} className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
                <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
                  <span className="text-[15px] font-semibold tracking-tight">{item.q}</span>
                  {open === i ? <Minus className="h-4 w-4 shrink-0 text-muted-foreground" /> : <Plus className="h-4 w-4 shrink-0 text-muted-foreground" />}
                </button>
                {open === i && <p className="px-5 pb-4 text-[13.5px] leading-relaxed text-muted-foreground">{item.a}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Finale ──────────────────────────────────────────────────── */}
      <section className="px-5 py-20 lg:px-8 lg:py-28">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] p-10 text-center text-white lg:p-16" style={{ background: "var(--grad-brand)" }}>
          <span className="blob left-1/4 -top-12 h-64 w-64 bg-white/20 drift" aria-hidden />
          <div className="relative">
            <p className="label-mono inline-flex items-center justify-center gap-2 text-white/70"><Sparkles className="h-3 w-3" /> {c.finaleKicker}</p>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-[clamp(32px,5.5vw,68px)] font-bold leading-[1] tracking-tight">{c.finaleH[0]} <span style={{ fontFamily: "var(--font-display)" }}>{c.finaleH[1]}</span></h2>
            <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-white/85">{c.finaleBody}</p>
            <div className="mt-9"><Link href="/signup" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-foreground transition hover:bg-white/90">{c.cta1} <ArrowRight className="h-4 w-4" /></Link></div>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────── */}
      <footer className="border-t border-border py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 text-sm text-muted-foreground md:grid-cols-5 lg:px-8">
          <div className="col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5"><LogoMark className="h-7 w-7" /><span className="font-display text-base font-bold tracking-tight text-foreground">Seelab</span></Link>
            <p className="mt-3 max-w-xs text-[12.5px] leading-relaxed text-muted-foreground">{c.footTagline} · [Domain] · © 2026.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {c.platforms.map((p) => (
                <span key={p} className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium ring-1 ring-border">{p}</span>
              ))}
            </div>
          </div>
          <div>
            <p className="label-mono mb-3 text-muted-foreground">{lang === "tr" ? "Ürün" : "Product"}</p>
            <ul className="space-y-1.5">
              <li><a href="#what" className="hover:text-foreground">{c.nav[0]}</a></li>
              <li><a href="#steps" className="hover:text-foreground">{c.nav[1]}</a></li>
              <li><a href="#showcase" className="hover:text-foreground">{c.showcaseKicker}</a></li>
              {SHOW_UNVERIFIED && <li><a href="#pricing" className="hover:text-foreground">{c.nav[2]}</a></li>}
              <li><Link href="/login" className="hover:text-foreground">{c.demo}</Link></li>
            </ul>
          </div>
          <div>
            <p className="label-mono mb-3 text-muted-foreground">{lang === "tr" ? "Kaynaklar" : "Resources"}</p>
            <ul className="space-y-1.5">
              <li><a href="#" className="hover:text-foreground">{lang === "tr" ? "Hook kütüphanesi" : "Hook library"}</a></li>
              <li><a href="#" className="hover:text-foreground">{lang === "tr" ? "Aktör kadrosu" : "Actor cast"}</a></li>
              <li><a href="#" className="hover:text-foreground">{lang === "tr" ? "UGC rehberi" : "UGC guide"}</a></li>
              <li><a href="#" className="hover:text-foreground">API</a></li>
            </ul>
          </div>
          <div>
            <p className="label-mono mb-3 text-muted-foreground">{lang === "tr" ? "Şirket" : "Company"}</p>
            <ul className="space-y-1.5"><li>[E-Mail]</li><li>{lang === "tr" ? "Hakkında" : "About"}</li><li>{lang === "tr" ? "Gizlilik" : "Privacy"}</li><li>{lang === "tr" ? "Kullanım koşulları" : "Terms"}</li></ul>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-border px-5 pt-7 text-[12px] text-muted-foreground sm:flex-row lg:px-8">
          <p className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-primary" /> {lang === "tr" ? "AI aktörler kurgusaldır · gerçek kişi taklit edilmez" : "AI actors are fictional · no real person is impersonated"}</p>
          <p>© 2026 Seelab · {lang === "tr" ? "Tüm hakları saklıdır" : "All rights reserved"}</p>
        </div>
      </footer>
    </div>
  );
}
