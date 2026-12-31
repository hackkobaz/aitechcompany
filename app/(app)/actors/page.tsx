"use client";

import { Plus, Mic, Film, Gauge, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/i18n/language-provider";
import { actors } from "@/lib/demo/data";

export default function ActorsPage() {
  const { lang, t } = useLang();
  const m = {
    tr: { title: "Aktörler", sub: "Senaryonu sunan AI sunucular. Hepsi kurgusal personalar.", add: "Aktör ekle", videos: "video", score: "ort. skor", accent: "Aksan", cast: "Bu aktörle çek", preview: "Önizle" },
    en: { title: "Actors", sub: "The AI presenters who deliver your script. All fictional personas.", add: "Add actor", videos: "videos", score: "avg score", accent: "Accent", cast: "Cast this actor", preview: "Preview" },
  }[lang];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">{m.title}</h2>
          <p className="text-sm text-muted-foreground">{m.sub}</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> {m.add}</Button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {actors.map((a) => (
          <article key={a.id} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-pop">
            {/* persona header with gradient + emoji */}
            <div className="relative h-32 overflow-hidden" style={{ background: `linear-gradient(150deg, oklch(80% 0.13 ${a.hue}) 0%, oklch(58% 0.2 ${Number(a.hue) + 8}) 55%, oklch(42% 0.16 ${Number(a.hue) + 290}) 100%)` }}>
              <span className="absolute -top-6 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(circle, rgba(255,255,255,0.5), transparent 70%)" }} />
              <span className="absolute inset-0 grid place-items-center text-[56px] drop-shadow-lg transition-transform duration-500 group-hover:scale-110">{a.emoji}</span>
              <button className="absolute bottom-2.5 right-2.5 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-foreground opacity-0 shadow-pop transition group-hover:opacity-100" aria-label={m.preview}>
                <Play className="h-4 w-4 translate-x-0.5 fill-current" />
              </button>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold tracking-tight">{a.name}</h3>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary"><Gauge className="h-3.5 w-3.5" />{a.avgScore}</span>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">{t(a.persona)}</p>
              <div className="mt-4 flex items-center gap-4 border-t border-border pt-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Mic className="h-3.5 w-3.5" />{t(a.accent)}</span>
                <span className="inline-flex items-center gap-1"><Film className="h-3.5 w-3.5" />{a.videos} {m.videos}</span>
              </div>
              <Button variant="outline" size="sm" className="mt-4 w-full">{m.cast}</Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
