"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import appConfig from "@/app.config";
import { Icon } from "@/components/ui/icon";
import { useLang } from "@/components/i18n/language-provider";
import { cn } from "@/lib/utils";

// Bottom navigation for small screens; the desktop sidebar is hidden below md.
export function MobileNav() {
  const pathname = usePathname();
  const { t } = useLang();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-sidebar-border bg-sidebar text-sidebar-foreground md:hidden pb-[env(safe-area-inset-bottom)]">
      <ul className="grid grid-cols-4">
        {appConfig.nav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center gap-1 px-2 py-2.5 text-[11px] font-medium transition-colors",
                  active ? "text-white" : "text-sidebar-muted hover:text-sidebar-foreground",
                )}
              >
                <Icon name={item.icon} className="h-5 w-5" />
                <span className="truncate">{t(item.label)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
