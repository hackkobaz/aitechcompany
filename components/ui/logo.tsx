import { cn } from "@/lib/utils";
import appConfig from "@/app.config";

/** Seelab logomark — a clapperboard spotlight with a person stepping into the beam. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label={appConfig.name}>
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9d6c" />
          <stop offset="0.5" stopColor="#f5604a" />
          <stop offset="1" stopColor="#8e3a7d" />
        </linearGradient>
        <linearGradient id="sbeam" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#fff0d6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#sg)" />
      <rect width="40" height="40" rx="11" fill="#fff" opacity="0.06" />
      {/* clapper top bar */}
      <path d="M9 12.4 L29.5 8.4 L30.6 13.4 L10.1 17.4 Z" fill="#fff" opacity="0.92" />
      <path d="M12 11.9 L13.2 14.7 L16.3 14.1 L15.1 11.3 Z" fill="#8e3a7d" />
      <path d="M18.6 10.6 L19.8 13.4 L22.9 12.8 L21.7 10 Z" fill="#8e3a7d" />
      <path d="M25.2 9.3 L26.4 12.1 L29.5 11.5 L28.3 8.7 Z" fill="#8e3a7d" />
      {/* spotlight beam */}
      <path d="M20 18 L11 33 L29 33 Z" fill="url(#sbeam)" />
      {/* person in the beam */}
      <circle cx="20" cy="24.4" r="2.5" fill="#fff" />
      <path d="M15.6 33 C15.6 29.4 17.6 27.4 20 27.4 C22.4 27.4 24.4 29.4 24.4 33 Z" fill="#fff" />
    </svg>
  );
}

export function Logo({
  className,
  withWordmark = true,
  onDark = false,
}: {
  className?: string;
  withWordmark?: boolean;
  onDark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-8 w-8 shrink-0 drop-shadow-sm" />
      {withWordmark && (
        <span
          className={cn(
            "font-display text-lg font-bold tracking-tight",
            onDark ? "text-sidebar-foreground" : "text-foreground",
          )}
        >
          {appConfig.name}
        </span>
      )}
    </span>
  );
}
