/**
 * ActorCard — a stylized, tasteful vertical "UGC actor" card. Stands in for the
 * AI-generated UGC ad clips in demo mode — NO fake faces/video, just a warm
 * gradient backdrop, a person emoji "actor", a script-hook caption, duration
 * and a hook score. Parameterised by hue + emoji.
 */
import type { CSSProperties } from "react";
import { Play } from "lucide-react";

export interface ActorCardProps {
  hue: string;
  emoji: string;
  hook: string;
  duration?: string;
  score?: number;
  actor?: string;
  className?: string;
  style?: CSSProperties;
  /** subtle play overlay on hover */
  playable?: boolean;
}

/** Hook score → tone color. */
function scoreColor(n: number) {
  if (n >= 90) return "var(--color-success)";
  if (n >= 80) return "var(--color-primary)";
  return "var(--color-warning)";
}

export function ActorCard({
  hue,
  emoji,
  hook,
  duration = "0:24",
  score,
  actor,
  className,
  style,
  playable = true,
}: ActorCardProps) {
  return (
    <div
      className={`group relative aspect-[9/16] w-full overflow-hidden rounded-2xl ${className ?? ""}`}
      style={style}
    >
      {/* warm gradient backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(155deg, oklch(78% 0.14 ${hue}) 0%, oklch(62% 0.2 ${Number(hue) + 8}) 48%, oklch(42% 0.16 ${Number(hue) + 290}) 100%)`,
        }}
      />
      {/* soft spotlight */}
      <div
        className="absolute -top-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.5), transparent 70%)" }}
      />
      {/* grain-ish vignette */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(120% 80% at 50% 0%, transparent 50%, rgba(20,5,25,0.42) 100%)" }} />

      {/* the "actor" */}
      <div className="absolute inset-x-0 top-[20%] grid place-items-center">
        <span className="text-[64px] leading-none drop-shadow-lg transition-transform duration-500 group-hover:scale-105 sm:text-[78px]">{emoji}</span>
      </div>

      {/* top row: duration + score */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-2.5">
        <span className="rounded-md bg-black/40 px-1.5 py-0.5 text-[10px] font-semibold text-white tabular-nums backdrop-blur">{duration}</span>
        {score != null && (
          <span
            className="inline-flex items-center gap-1 rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: scoreColor(score) }} />
            {score}
          </span>
        )}
      </div>

      {/* play overlay */}
      {playable && (
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-foreground opacity-0 shadow-pop transition-all duration-300 group-hover:scale-105 group-hover:opacity-100">
            <Play className="h-5 w-5 translate-x-0.5 fill-current" />
          </span>
        </span>
      )}

      {/* caption: script hook, UGC style */}
      <div className="absolute inset-x-0 bottom-0 p-3">
        {actor && <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-white/70">@{actor}</p>}
        <p
          className="text-[13px] font-bold leading-snug text-white"
          style={{ textShadow: "0 1px 8px rgba(20,5,25,0.6)" }}
        >
          “{hook}”
        </p>
      </div>
    </div>
  );
}
