/**
 * Seelab demo data — an AI UGC ad video generator for DTC brands. With no API
 * keys, the studio renders from this file; stylized gradient "actor" cards
 * stand in for the generated clips. Wire Kie.ai + ElevenLabs (run /setup) for
 * real generation.
 */
import type { L } from "@/lib/i18n/config";

export type VideoStatus = "queued" | "scripting" | "rendering" | "ready";

/* ── Actors — the AI presenters who deliver your script ──────────────────── */
export interface Actor {
  id: string;
  name: string;
  persona: L;
  accent: L;
  emoji: string;
  hue: string;
  videos: number;
  avgScore: number;
}

export const actors: Actor[] = [
  { id: "ac1", name: "Mia", persona: { tr: "Enerjik Gen-Z vlogger", en: "Energetic Gen-Z vlogger" }, accent: { tr: "Amerikan İngilizcesi", en: "US English" }, emoji: "💁‍♀️", hue: "25", videos: 42, avgScore: 91 },
  { id: "ac2", name: "Deniz", persona: { tr: "Samimi Türk influencer", en: "Warm Turkish influencer" }, accent: { tr: "İstanbul Türkçesi", en: "Istanbul Turkish" }, emoji: "🧑‍🦱", hue: "40", videos: 31, avgScore: 88 },
  { id: "ac3", name: "Theo", persona: { tr: "Sakin tech reviewer", en: "Calm tech reviewer" }, accent: { tr: "İngiliz aksanı", en: "British accent" }, emoji: "🧔", hue: "320", videos: 27, avgScore: 86 },
  { id: "ac4", name: "Lina", persona: { tr: "Sıcak anne / lifestyle", en: "Cozy mom / lifestyle" }, accent: { tr: "Avrupa İngilizcesi", en: "European English" }, emoji: "👩", hue: "350", videos: 23, avgScore: 89 },
  { id: "ac5", name: "Kai", persona: { tr: "Spor & fitness koçu", en: "Sporty fitness coach" }, accent: { tr: "Avustralya aksanı", en: "Australian accent" }, emoji: "🧑‍🦰", hue: "15", videos: 19, avgScore: 84 },
  { id: "ac6", name: "Sora", persona: { tr: "Estetik beauty creator", en: "Aesthetic beauty creator" }, accent: { tr: "Nazik kadın sesi", en: "Soft female voice" }, emoji: "👩‍🦳", hue: "300", videos: 16, avgScore: 92 },
];

/* ── Scripts — the hooks your actors deliver ─────────────────────────────── */
export interface Script {
  id: string;
  hook: L;
  body: L;
  cta: L;
  product: string;
  angle: L;
  hue: string;
  usedIn: number;
}

export const scripts: Script[] = [
  {
    id: "sc1",
    hook: { tr: "Bu serumu 3 hafta bıraktım, sonra...", en: "I quit this serum for 3 weeks, then…" },
    body: { tr: "Cildim küstü. Geri döndüğümde fark 2 günde geldi — gözeneklerim sıkılaştı, parlama gitti.", en: "My skin revolted. Back on it, the difference hit in 2 days — tighter pores, no more shine." },
    cta: { tr: "Linkten %20 indirimle dene", en: "Try it 20% off from the link" },
    product: "GlowDrop Serum", angle: { tr: "Önce/sonra", en: "Before/after" }, hue: "25", usedIn: 6,
  },
  {
    id: "sc2",
    hook: { tr: "Annem bunu görünce sipariş verdi.", en: "My mom ordered this the second she saw it." },
    body: { tr: "10 saniyede kurulan kahve makinesi. Kapsül yok, çöp yok, tek tuş.", en: "A coffee maker that sets up in 10 seconds. No pods, no waste, one button." },
    cta: { tr: "Stoklar bitmeden al", en: "Grab one before it sells out" },
    product: "BrewOne", angle: { tr: "Sosyal kanıt", en: "Social proof" }, hue: "40", usedIn: 4,
  },
  {
    id: "sc3",
    hook: { tr: "Bunu söylememem gerekiyor ama...", en: "I'm probably not supposed to say this but…" },
    body: { tr: "Bu protein tozu gerçekten kek gibi. Şişme yok, suni tat yok — 3 ayda alıştım.", en: "This protein actually tastes like cake. No bloat, no fake aftertaste — hooked for 3 months." },
    cta: { tr: "İlk siparişte ücretsiz shaker", en: "Free shaker on your first order" },
    product: "PeakFuel", angle: { tr: "Sırrı açıklama", en: "Confession" }, hue: "15", usedIn: 5,
  },
  {
    id: "sc4",
    hook: { tr: "3 telefon kılıfı denedim. Sadece biri kaldı.", en: "I tried 3 phone cases. Only one survived." },
    body: { tr: "1.5 metreden düşürdüm, hiçbir şey olmadı. Manyetik, ince ve kaymıyor.", en: "Dropped it from 1.5m, nothing. Magnetic, slim, and it doesn't slip." },
    cta: { tr: "Renk seç, bugün kargoda", en: "Pick a color, ships today" },
    product: "CaseLab Armor", angle: { tr: "Karşılaştırma", en: "Comparison" }, hue: "320", usedIn: 3,
  },
  {
    id: "sc5",
    hook: { tr: "POV: nihayet 7 saat uyuyorsun.", en: "POV: you finally sleep 7 hours." },
    body: { tr: "Bu yastık boyun ağrımı bitirdi. Soğuk yüzeyli, hafıza köpüğü, gece terletmiyor.", en: "This pillow ended my neck pain. Cooling surface, memory foam, no night sweats." },
    cta: { tr: "100 gece denemeyle dene", en: "Try it with 100 nights risk-free" },
    product: "DriftPillow", angle: { tr: "POV anlatı", en: "POV story" }, hue: "300", usedIn: 4,
  },
];

/* ── UGC videos — actor delivers a script as a UGC ad ────────────────────── */
export interface UgcVideo {
  id: string;
  hook: L;
  actor: string;
  emoji: string;
  product: string;
  duration: string;
  status: VideoStatus;
  hookScore: number;
  hue: string;
  channel: L;
}

export const ugcVideos: UgcVideo[] = [
  { id: "u1", hook: { tr: "Bu serumu 3 hafta bıraktım, sonra...", en: "I quit this serum for 3 weeks, then…" }, actor: "Sora", emoji: "👩‍🦳", product: "GlowDrop Serum", duration: "0:24", status: "ready", hookScore: 94, hue: "300", channel: { tr: "TikTok · Dikey", en: "TikTok · Vertical" } },
  { id: "u2", hook: { tr: "Annem bunu görünce sipariş verdi.", en: "My mom ordered this the second she saw it." }, actor: "Lina", emoji: "👩", product: "BrewOne", duration: "0:21", status: "ready", hookScore: 90, hue: "40", channel: { tr: "Reels · Dikey", en: "Reels · Vertical" } },
  { id: "u3", hook: { tr: "Bunu söylememem gerekiyor ama...", en: "I'm probably not supposed to say this but…" }, actor: "Mia", emoji: "💁‍♀️", product: "PeakFuel", duration: "0:28", status: "rendering", hookScore: 88, hue: "25", channel: { tr: "TikTok · Dikey", en: "TikTok · Vertical" } },
  { id: "u4", hook: { tr: "3 telefon kılıfı denedim. Sadece biri kaldı.", en: "I tried 3 phone cases. Only one survived." }, actor: "Theo", emoji: "🧔", product: "CaseLab Armor", duration: "0:26", status: "ready", hookScore: 85, hue: "320", channel: { tr: "Shorts · Dikey", en: "Shorts · Vertical" } },
  { id: "u5", hook: { tr: "POV: nihayet 7 saat uyuyorsun.", en: "POV: you finally sleep 7 hours." }, actor: "Deniz", emoji: "🧑‍🦱", product: "DriftPillow", duration: "0:23", status: "scripting", hookScore: 87, hue: "350", channel: { tr: "Reels · Dikey", en: "Reels · Vertical" } },
  { id: "u6", hook: { tr: "Kahveni 10 saniyede demle, kanıtlayayım.", en: "Brew coffee in 10 seconds, let me prove it." }, actor: "Kai", emoji: "🧑‍🦰", product: "BrewOne", duration: "0:19", status: "ready", hookScore: 91, hue: "15", channel: { tr: "TikTok · Dikey", en: "TikTok · Vertical" } },
  { id: "u7", hook: { tr: "Bunu 1.5 metreden düşürdüm. İzle.", en: "I dropped this from 1.5m. Watch." }, actor: "Theo", emoji: "🧔", product: "CaseLab Armor", duration: "0:17", status: "ready", hookScore: 83, hue: "300", channel: { tr: "Shorts · Dikey", en: "Shorts · Vertical" } },
  { id: "u8", hook: { tr: "Parası neye gidiyor sandığını biliyorum.", en: "I know what you think you're paying for." }, actor: "Mia", emoji: "💁‍♀️", product: "GlowDrop Serum", duration: "0:25", status: "queued", hookScore: 86, hue: "30", channel: { tr: "Reels · Dikey", en: "Reels · Vertical" } },
];

/* ── KPIs for the hero ───────────────────────────────────────────────────── */
export const kpis = {
  videosMade: "184",
  avgHookScore: "88",
  bestCtr: "6.4%",
  costSaved: "$41K",
  queue: 3,
};

/* ── Render queue (live progress) ────────────────────────────────────────── */
export interface RenderJob {
  id: string;
  label: string;
  stage: L;
  kind: "script" | "voice" | "render" | "caption";
  progress: number; // 0-100
  eta: string;
}
export const renderQueue: RenderJob[] = [
  { id: "r1", label: "PeakFuel · Mia", stage: { tr: "Aktör sahneyi oynuyor", en: "Actor performing the scene" }, kind: "render", progress: 64, eta: "~2 dk" },
  { id: "r2", label: "DriftPillow · Deniz", stage: { tr: "Senaryo yazılıyor", en: "Writing the script" }, kind: "script", progress: 28, eta: "~3 dk" },
  { id: "r3", label: "GlowDrop · Mia", stage: { tr: "Sıraya alındı", en: "Queued" }, kind: "voice", progress: 0, eta: "~5 dk" },
];

/* ── Channels (where videos get published) ───────────────────────────────── */
export const channels: { name: string; live: number; tone: "success" | "warning" | "neutral" }[] = [
  { name: "TikTok", live: 38, tone: "success" },
  { name: "Instagram Reels", live: 41, tone: "success" },
  { name: "YouTube Shorts", live: 22, tone: "warning" },
  { name: "Meta Ads", live: 17, tone: "success" },
];

/* ── Hook-score performance over the last 14 renders ─────────────────────── */
export const score14 = [71, 74, 78, 76, 82, 80, 85, 84, 88, 86, 90, 89, 92, 94];

/* ── Top performing hooks (by CTR) ───────────────────────────────────────── */
export interface TopHook { id: string; hook: L; product: string; ctr: string; up: boolean; }
export const topHooks: TopHook[] = [
  { id: "t1", hook: { tr: "Bu serumu 3 hafta bıraktım, sonra...", en: "I quit this serum for 3 weeks, then…" }, product: "GlowDrop", ctr: "6.4%", up: true },
  { id: "t2", hook: { tr: "Kahveni 10 saniyede demle, kanıtlayayım.", en: "Brew coffee in 10 seconds, let me prove it." }, product: "BrewOne", ctr: "5.8%", up: true },
  { id: "t3", hook: { tr: "POV: nihayet 7 saat uyuyorsun.", en: "POV: you finally sleep 7 hours." }, product: "DriftPillow", ctr: "5.1%", up: false },
  { id: "t4", hook: { tr: "Annem bunu görünce sipariş verdi.", en: "My mom ordered this the second she saw it." }, product: "BrewOne", ctr: "4.9%", up: true },
];

/* ── Activity feed ───────────────────────────────────────────────────────── */
export interface DActivity { id: string; who: L; action: L; target: string; at: string; tone: "neutral" | "success" | "warning" | "info"; }
export const activity: DActivity[] = [
  { id: "a1", who: { tr: "Seelab", en: "Seelab" }, action: { tr: "UGC reklamını render etti:", en: "rendered the UGC ad for" }, target: "GlowDrop Serum", at: "2026-06-13T09:05:00Z", tone: "success" },
  { id: "a2", who: { tr: "Sen", en: "You" }, action: { tr: "yeni senaryo ekledi:", en: "added a new script for" }, target: "DriftPillow", at: "2026-06-13T08:30:00Z", tone: "info" },
  { id: "a3", who: { tr: "Seelab", en: "Seelab" }, action: { tr: "Mia'nın sesini ElevenLabs ile üretti:", en: "generated Mia's voiceover via ElevenLabs for" }, target: "PeakFuel", at: "2026-06-12T18:40:00Z", tone: "neutral" },
  { id: "a4", who: { tr: "Sistem", en: "System" }, action: { tr: "düşük hook skoru uyardı:", en: "flagged a low hook score on" }, target: "CaseLab Armor", at: "2026-06-12T16:10:00Z", tone: "warning" },
  { id: "a5", who: { tr: "Seelab", en: "Seelab" }, action: { tr: "4 varyantı TikTok'a yayınladı:", en: "published 4 variants to TikTok for" }, target: "BrewOne", at: "2026-06-12T11:25:00Z", tone: "success" },
];

/* ── Brand presets (the DTC brands using Seelab) ──────────────────────────── */
export const brands = ["GlowDrop", "BrewOne", "PeakFuel", "CaseLab", "DriftPillow", "Lumé", "NorthPeak", "Velour", "SoleMate", "PurePour"];

/* ── Performance by video (CTR / views) ──────────────────────────────────── */
export interface VideoPerf {
  id: string;
  product: string;
  actor: string;
  emoji: string;
  hue: string;
  channel: L;
  views: number;
  ctr: string;
  hookScore: number;
  up: boolean;
}
export const videoPerf: VideoPerf[] = [
  { id: "p1", product: "GlowDrop Serum", actor: "Sora", emoji: "👩‍🦳", hue: "300", channel: { tr: "TikTok", en: "TikTok" }, views: 184200, ctr: "6.4%", hookScore: 94, up: true },
  { id: "p2", product: "BrewOne", actor: "Kai", emoji: "🧑‍🦰", hue: "15", channel: { tr: "TikTok", en: "TikTok" }, views: 142800, ctr: "5.8%", hookScore: 91, up: true },
  { id: "p3", product: "PeakFuel", actor: "Mia", emoji: "💁‍♀️", hue: "25", channel: { tr: "Reels", en: "Reels" }, views: 98400, ctr: "5.2%", hookScore: 88, up: true },
  { id: "p4", product: "DriftPillow", actor: "Deniz", emoji: "🧑‍🦱", hue: "350", channel: { tr: "Reels", en: "Reels" }, views: 76900, ctr: "5.1%", hookScore: 87, up: false },
  { id: "p5", product: "CaseLab Armor", actor: "Theo", emoji: "🧔", hue: "320", channel: { tr: "Shorts", en: "Shorts" }, views: 61500, ctr: "4.6%", hookScore: 85, up: false },
  { id: "p6", product: "BrewOne", actor: "Lina", emoji: "👩", hue: "40", channel: { tr: "Meta Ads", en: "Meta Ads" }, views: 53200, ctr: "4.9%", hookScore: 90, up: true },
];

/* ── Views over time (last 14 days, in thousands) ────────────────────────── */
export const views14 = [12, 18, 16, 24, 31, 28, 39, 44, 41, 52, 58, 64, 71, 83];

/* ── Actor usage breakdown (videos rendered per actor) ───────────────────── */
export interface ActorUsage { name: string; emoji: string; hue: string; videos: number; share: number; }
export const actorUsage: ActorUsage[] = [
  { name: "Mia", emoji: "💁‍♀️", hue: "25", videos: 42, share: 28 },
  { name: "Deniz", emoji: "🧑‍🦱", hue: "40", videos: 31, share: 21 },
  { name: "Theo", emoji: "🧔", hue: "320", videos: 27, share: 18 },
  { name: "Lina", emoji: "👩", hue: "350", videos: 23, share: 15 },
  { name: "Sora", emoji: "👩‍🦳", hue: "300", videos: 16, share: 11 },
  { name: "Kai", emoji: "🧑‍🦰", hue: "15", videos: 11, share: 7 },
];

/* ── Hook-style usage breakdown ──────────────────────────────────────────── */
export interface HookUsage { label: L; share: number; }
export const hookUsage: HookUsage[] = [
  { label: { tr: "Önce/sonra", en: "Before/after" }, share: 32 },
  { label: { tr: "Sosyal kanıt", en: "Social proof" }, share: 24 },
  { label: { tr: "POV anlatı", en: "POV story" }, share: 19 },
  { label: { tr: "Sırrı açıklama", en: "Confession" }, share: 15 },
  { label: { tr: "Karşılaştırma", en: "Comparison" }, share: 10 },
];

/* ── Credits / usage meter ───────────────────────────────────────────────── */
export const usage = {
  plan: "Creator",
  renderCredits: { used: 184, total: 300 },
  voiceMinutes: { used: 142, total: 240 },
  storageGb: { used: 18, total: 50 },
  renewsIn: { tr: "11 gün", en: "11 days" },
};
