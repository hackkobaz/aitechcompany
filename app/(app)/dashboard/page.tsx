"use client";

import Link from "next/link";
import {
  ArrowUpRight, Wand2, Clapperboard, Mic, Captions, GitBranch, Send,
  TrendingUp, TrendingDown, Film, Gauge, MousePointerClick, PiggyBank,
  Eye, Zap, Play, BarChart3, Coins, Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ActorCard } from "@/components/actor-card";
import { useLang } from "@/components/i18n/language-provider";
import {
  actors, activity, actorUsage, channels, hookUsage, kpis, renderQueue, score14,
  scripts, topHooks, ugcVideos, usage, videoPerf, views14,
} from "@/lib/demo/data";
import { formatRelative } from "@/lib/utils";

const statusLabel = {
  queued: { tr: "Kuyrukta", en: "Queued" }, scripting: { tr: "Senaryo", en: "Scripting" },
  rendering: { tr: "Render", en: "Rendering" }, ready: { tr: "Hazır", en: "Ready" },
} as const;
const statusTone = { queued: "neutral", scripting: "info", rendering: "warning", ready: "success" } as const;
const kindIcon = { script: Wand2, voice: Mic, render: Clapperboard, caption: Captions };

function Sparkline({ data }: { data: number[] }) {
  const w = 280, h = 64, max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - ((v - min) / (max - min || 1)) * (h - 8) - 4]);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const area = `${line} L${w} ${h} L0 ${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-16 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-primary)" stopOpacity="0.32" />
          <stop offset="1" stopColor="var(--color-primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#spark)" />
      <path d={line} fill="none" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="3.5" fill="var(--color-primary)" />
    </svg>
  );
}

function Bars({ data }: { data: number[] }) {
  const max = Math.max(...data);
  return (
    <div className="flex h-20 items-end gap-1.5">
      {data.map((v, i) => (
        <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${(v / max) * 100}%`, backgroundImage: "linear-gradient(180deg, var(--color-primary), color-mix(in oklch, var(--color-serif) 60%, var(--color-primary)))", opacity: 0.45 + (i / data.length) * 0.55 }} />
      ))}
    </div>
  );
}

function formatViews(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(n >= 100000 ? 0 : 1)}K` : `${n}`;
}

export default function SeelabStudio() {
  const { lang, t } = useLang();
  const rendering = ugcVideos.find((v) => v.status === "rendering") ?? ugcVideos[0];
  const grid = ugcVideos.filter((v) => v.id !== rendering.id);

  const m = {
    tr: {
      eyebrow: "Stüdyo · Bugün", hi: "Selam.", body: "Markaların canlı. Bir senaryo yapıştır; Seelab aktörü seçer, sesi üretir ve UGC reklamını render eder.",
      make: "UGC üret", queue: "render kuyruğunda", rendering: "Şu an render ediliyor", hookScore: "Hook skoru",
      videosMade: "Üretilen video", avgScore: "Ort. hook skoru", bestCtr: "En iyi hook CTR", costSaved: "Tasarruf (vs çekim)",
      totalViews: "Toplam izlenme", renderTime: "Ort. render süresi",
      gallery: "UGC galerisi", all: "Tümü", queueT: "Render kuyruğu", jobs: "iş", channelsT: "Yayın kanalları", live: "canlı",
      scriptsT: "Senaryolar", actorsT: "Aktör kadrosu", videos: "video", perf: "Hook skoru eğilimi", last14: "son 14 render",
      topHooks: "En iyi dönüşen hook'lar", activity: "Son hareketler",
      viewsT: "İzlenme eğilimi", viewsSub: "son 14 gün · bin", perfTableT: "Video performansı", perfTableSub: "izlenme & CTR",
      thViews: "İzlenme", thCtr: "CTR", thScore: "Skor", thVideo: "Video",
      actorUseT: "Aktör kullanımı", hookUseT: "Hook stili dağılımı", usageT: "Kredi & kullanım",
      renderCredits: "Render kredisi", voiceMin: "Seslendirme dk", storage: "Depolama", renews: "yenileniyor",
      upgrade: "Yükselt", plan: "plan",
    },
    en: {
      eyebrow: "Studio · Today", hi: "Hi.", body: "Your brands are live. Paste a script; Seelab casts an actor, generates the voice and renders the UGC ad.",
      make: "Make a UGC ad", queue: "in the render queue", rendering: "Rendering now", hookScore: "Hook score",
      videosMade: "Videos made", avgScore: "Avg hook score", bestCtr: "Best hook CTR", costSaved: "Saved (vs shoots)",
      totalViews: "Total views", renderTime: "Avg render time",
      gallery: "UGC gallery", all: "All", queueT: "Render queue", jobs: "jobs", channelsT: "Publishing channels", live: "live",
      scriptsT: "Scripts", actorsT: "Actor cast", videos: "videos", perf: "Hook score trend", last14: "last 14 renders",
      topHooks: "Best-converting hooks", activity: "Recent activity",
      viewsT: "Views trend", viewsSub: "last 14 days · thousands", perfTableT: "Video performance", perfTableSub: "views & CTR",
      thViews: "Views", thCtr: "CTR", thScore: "Score", thVideo: "Video",
      actorUseT: "Actor usage", hookUseT: "Hook style mix", usageT: "Credits & usage",
      renderCredits: "Render credits", voiceMin: "Voice minutes", storage: "Storage", renews: "renews in",
      upgrade: "Upgrade", plan: "plan",
    },
  }[lang];

  const stats = [
    { icon: Film, value: kpis.videosMade, label: m.videosMade, good: false },
    { icon: Gauge, value: kpis.avgHookScore, label: m.avgScore, good: false },
    { icon: MousePointerClick, value: kpis.bestCtr, label: m.bestCtr, good: true },
    { icon: PiggyBank, value: kpis.costSaved, label: m.costSaved, good: true },
    { icon: Eye, value: "1.2M", label: m.totalViews, good: true },
    { icon: Clapperboard, value: "28s", label: m.renderTime, good: false },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden rounded-3xl ring-1 ring-border shadow-soft" style={{ background: "var(--grad-hero)" }}>
        <span className="blob -left-12 -top-20 h-64 w-64 bg-primary/30 drift" aria-hidden />
        <span className="blob right-1/3 top-10 h-40 w-40 drift" aria-hidden style={{ background: "color-mix(in oklch, var(--color-serif) 35%, transparent)", animationDelay: "2s" }} />
        <div className="relative grid gap-7 p-7 lg:grid-cols-[1.1fr_0.7fr] lg:p-9">
          <div className="flex flex-col">
            <p className="label-mono flex items-center gap-2 text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary pulse-dot" /> {m.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-[34px] font-bold leading-[1.04] tracking-tight lg:text-[44px]">
              {m.hi} <span className="display-accent">{kpis.queue} {m.queue}.</span>
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{m.body}</p>
            <div className="mt-5">
              <Link href="/videos"><Button size="lg" className="gap-2"><Wand2 className="h-4 w-4" /> {m.make}</Button></Link>
            </div>
            <div className="mt-auto grid grid-cols-2 gap-3 pt-7 sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl bg-card/70 p-3 ring-1 ring-border backdrop-blur">
                  <s.icon className="h-4 w-4 text-primary" />
                  <p className={`mt-2 font-display text-xl font-bold tabular-nums ${s.good ? "text-success" : ""}`}>{s.value}</p>
                  <p className="text-[11px] leading-tight text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Featured rendering actor card */}
          <div className="mx-auto w-full max-w-[230px]">
            <div className="relative glow rounded-2xl">
              <ActorCard
                hue={rendering.hue} emoji={rendering.emoji} hook={t(rendering.hook)}
                duration={rendering.duration} score={rendering.hookScore} actor={rendering.actor}
                className="shadow-pop ring-1 ring-border floaty"
              />
            </div>
            <div className="mt-3 rounded-xl bg-card/80 p-3 ring-1 ring-border backdrop-blur">
              <div className="mb-1.5 flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1 font-medium text-muted-foreground"><Clapperboard className="h-3 w-3" /> {m.rendering}</span>
                <span className="tabular-nums text-primary">64%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full" style={{ width: "64%", backgroundImage: "linear-gradient(90deg, var(--color-primary), var(--color-serif))" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Render queue + channels ─────────────────────────────────── */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold tracking-tight">{m.queueT}</h2>
            <span className="label-mono text-muted-foreground">{renderQueue.length} {m.jobs}</span>
          </div>
          <ul className="mt-4 space-y-4">
            {renderQueue.map((j) => {
              const Icon = kindIcon[j.kind];
              const active = j.progress > 0;
              return (
                <li key={j.id} className="flex items-center gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <p className="truncate font-medium">{j.label}</p>
                      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{active ? `${j.progress}% · ${j.eta}` : j.eta}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{t(j.stage)}</p>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                      <div className={`h-full rounded-full ${active ? "bg-primary" : "bg-border"}`} style={{ width: `${Math.max(j.progress, 4)}%`, backgroundImage: active ? "linear-gradient(90deg, var(--color-primary), var(--color-serif))" : undefined }} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h2 className="font-display text-lg font-bold tracking-tight">{m.channelsT}</h2>
          <ul className="mt-4 space-y-2.5">
            {channels.map((p) => (
              <li key={p.name} className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5">
                <span className={`h-2 w-2 rounded-full ${p.tone === "success" ? "bg-success" : p.tone === "warning" ? "bg-warning" : "bg-muted-foreground"}`} />
                <span className="flex-1 text-sm font-medium">{p.name}</span>
                <span className="text-xs tabular-nums text-muted-foreground">{p.live} {m.live}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Signature UGC video grid ────────────────────────────────── */}
      <section>
        <div className="mb-3 flex items-end justify-between">
          <h2 className="font-display text-xl font-bold tracking-tight">{m.gallery}</h2>
          <Link href="/videos" className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">{m.all} <ArrowUpRight className="h-3.5 w-3.5" /></Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {grid.map((v) => (
            <div key={v.id} className="group">
              <div className="relative transition-transform duration-300 hover:-translate-y-1">
                <ActorCard hue={v.hue} emoji={v.emoji} hook={t(v.hook)} duration={v.duration} score={v.hookScore} actor={v.actor} className="shadow-soft ring-1 ring-border transition-shadow group-hover:shadow-pop" />
                <Badge tone={statusTone[v.status]} className="absolute right-2 top-9 shadow-sm">{t(statusLabel[v.status])}</Badge>
              </div>
              <p className="mt-2 truncate text-xs font-medium">{v.product}</p>
              <p className="truncate text-[11px] text-muted-foreground">{t(v.channel)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Views trend + credits/usage meter ───────────────────────── */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight"><BarChart3 className="h-4 w-4 text-primary" /> {m.viewsT}</h2>
              <p className="text-sm text-muted-foreground">{m.viewsSub}</p>
            </div>
            <div className="text-right">
              <p className="font-display text-2xl font-bold tabular-nums">{views14[views14.length - 1]}K</p>
              <p className="inline-flex items-center gap-0.5 text-xs font-semibold text-success"><TrendingUp className="h-3 w-3" />+17%</p>
            </div>
          </div>
          <div className="mt-5"><Bars data={views14} /></div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight"><Coins className="h-4 w-4 text-primary" /> {m.usageT}</h2>
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">{usage.plan} {m.plan}</span>
          </div>
          <ul className="space-y-3.5">
            {[
              { label: m.renderCredits, u: usage.renderCredits.used, total: usage.renderCredits.total },
              { label: m.voiceMin, u: usage.voiceMinutes.used, total: usage.voiceMinutes.total },
              { label: m.storage, u: usage.storageGb.used, total: usage.storageGb.total },
            ].map((row) => {
              const pct = Math.round((row.u / row.total) * 100);
              return (
                <li key={row.label}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium">{row.label}</span>
                    <span className="tabular-nums text-muted-foreground">{row.u} / {row.total}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundImage: pct > 85 ? "linear-gradient(90deg, var(--color-warning), var(--color-primary))" : "linear-gradient(90deg, var(--color-primary), var(--color-serif))" }} />
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3.5 text-xs text-muted-foreground">
            <span>{usage.renewsIn[lang]} {m.renews}</span>
            <Link href="/settings" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"><Sparkles className="h-3 w-3" /> {m.upgrade}</Link>
          </div>
        </div>
      </section>

      {/* ── Performance-by-video table + usage breakdowns ───────────── */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
        {/* video performance table */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight"><Eye className="h-4 w-4 text-primary" /> {m.perfTableT}</h2>
              <p className="text-sm text-muted-foreground">{m.perfTableSub}</p>
            </div>
            <Link href="/videos" className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">{m.all} <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="py-2 pr-3 text-left font-semibold">{m.thVideo}</th>
                  <th className="px-3 py-2 text-right font-semibold">{m.thViews}</th>
                  <th className="px-3 py-2 text-right font-semibold">{m.thCtr}</th>
                  <th className="py-2 pl-3 text-right font-semibold">{m.thScore}</th>
                </tr>
              </thead>
              <tbody>
                {videoPerf.map((v) => (
                  <tr key={v.id} className="border-b border-border/60 last:border-0">
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-base" style={{ background: `linear-gradient(140deg, oklch(86% 0.1 ${v.hue}), oklch(64% 0.18 ${Number(v.hue) + 290}))` }}>{v.emoji}</span>
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-semibold">{v.product}</p>
                          <p className="truncate text-[11px] text-muted-foreground">@{v.actor} · {t(v.channel)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums">{formatViews(v.views)}</td>
                    <td className="px-3 py-2.5 text-right">
                      <span className={`inline-flex items-center justify-end gap-1 font-semibold tabular-nums ${v.up ? "text-success" : "text-muted-foreground"}`}>
                        {v.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}{v.ctr}
                      </span>
                    </td>
                    <td className="py-2.5 pl-3 text-right">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary"><Zap className="h-3 w-3" />{v.hookScore}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* actor + hook usage breakdown */}
        <div className="space-y-5">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <h2 className="mb-4 inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight"><Play className="h-4 w-4 text-primary" /> {m.actorUseT}</h2>
            <ul className="space-y-3">
              {actorUsage.map((a) => (
                <li key={a.name} className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm" style={{ background: `linear-gradient(140deg, oklch(88% 0.09 ${a.hue}), oklch(72% 0.16 ${Number(a.hue) + 290}))` }}>{a.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-semibold">{a.name}</span>
                      <span className="tabular-nums text-muted-foreground">{a.videos} {m.videos}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full" style={{ width: `${a.share}%`, backgroundImage: "linear-gradient(90deg, var(--color-primary), var(--color-serif))" }} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <h2 className="mb-4 inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight"><Zap className="h-4 w-4 text-primary" /> {m.hookUseT}</h2>
            <ul className="space-y-2.5">
              {hookUsage.map((h) => (
                <li key={t(h.label)} className="flex items-center gap-3 text-sm">
                  <span className="w-28 shrink-0 truncate font-medium">{t(h.label)}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary/70" style={{ width: `${h.share}%` }} />
                  </div>
                  <span className="w-8 shrink-0 text-right text-xs tabular-nums text-muted-foreground">{h.share}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Scripts + actors ────────────────────────────────────────── */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold tracking-tight">{m.scriptsT}</h2>
            <Link href="/scripts" className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">{m.all} <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </div>
          <ul className="space-y-3">
            {scripts.slice(0, 4).map((s) => (
              <li key={s.id} className="flex items-start gap-3 rounded-xl border border-border p-3.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><GitBranch className="h-4 w-4" /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">“{t(s.hook)}”</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{s.product} · {t(s.angle)}</p>
                </div>
                <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground">{s.usedIn} {m.videos}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold tracking-tight">{m.actorsT}</h2>
            <Link href="/actors" className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">{m.all} <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </div>
          <ul className="space-y-2.5">
            {actors.slice(0, 4).map((a) => (
              <li key={a.id} className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-lg" style={{ background: `linear-gradient(140deg, oklch(88% 0.09 ${a.hue}), oklch(72% 0.16 ${Number(a.hue) + 290}))` }}>{a.emoji}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{a.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{t(a.persona)}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary"><Gauge className="h-3.5 w-3.5" />{a.avgScore}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Analytics: hook trend + top hooks + activity ─────────────── */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-display text-lg font-bold tracking-tight">{m.perf}</h2>
              <p className="text-sm text-muted-foreground">{m.last14}</p>
            </div>
            <div className="text-right">
              <p className="font-display text-2xl font-bold tabular-nums">{score14[score14.length - 1]}</p>
              <p className="inline-flex items-center gap-0.5 text-xs font-semibold text-success"><TrendingUp className="h-3 w-3" />+23</p>
            </div>
          </div>
          <div className="mt-4"><Sparkline data={score14} /></div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h2 className="font-display text-lg font-bold tracking-tight">{m.topHooks}</h2>
          <ul className="mt-4 space-y-3">
            {topHooks.map((h) => (
              <li key={h.id} className="flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">“{t(h.hook)}”</p>
                  <p className="truncate text-xs text-muted-foreground">{h.product}</p>
                </div>
                <span className={`inline-flex shrink-0 items-center gap-1 text-xs font-semibold tabular-nums ${h.up ? "text-success" : "text-muted-foreground"}`}>
                  {h.up ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}{h.ctr}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h2 className="font-display text-lg font-bold tracking-tight">{m.activity}</h2>
          <ul className="mt-4 space-y-4">
            {activity.map((a) => (
              <li key={a.id} className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <div className="min-w-0 text-sm">
                  <p className="leading-snug"><span className="font-medium">{t(a.who)}</span> <span className="text-muted-foreground">{t(a.action)}</span> <span className="font-medium">{a.target}</span></p>
                  <p className="text-xs text-muted-foreground">{formatRelative(a.at)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Publish strip ───────────────────────────────────────────── */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-sidebar p-6 text-sidebar-foreground shadow-soft">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/20 text-primary"><Send className="h-5 w-5" /></span>
          <div>
            <p className="font-display text-base font-bold">{lang === "tr" ? "Yeni reklam üretmeye hazır mısın?" : "Ready to make a new ad?"}</p>
            <p className="text-sm text-sidebar-muted">{lang === "tr" ? "Senaryo yapıştır, aktör seç, 30 saniyede render." : "Paste a script, pick an actor, render in 30 seconds."}</p>
          </div>
        </div>
        <Link href="/videos"><Button className="gap-2"><Wand2 className="h-4 w-4" /> {m.make}</Button></Link>
      </section>
    </div>
  );
}
