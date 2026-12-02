import { Link } from "@tanstack/react-router";
import { useSiteData } from "@/lib/store";

export function LeafMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <circle cx="24" cy="24" r="23" fill="var(--primary)" />
      <path d="M24 10c-9 7-11 18-4 26 8-3 13-15 4-26z" fill="var(--sage)" />
      <path d="M24 38V18" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 28l-5-4M24 23l4-3" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  const { settings } = useSiteData();
  return (
    <Link to="/" className="flex min-w-0 items-center gap-3">
      {settings.logo ? <img src={settings.logo} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" /> : <LeafMark className="h-10 w-10 shrink-0" />}
      <span className="min-w-0 leading-tight">
        <span className={`block truncate font-display text-lg font-semibold tracking-wide ${light ? "text-primary-foreground" : "text-primary"}`}>{settings.siteTitle}</span>
        <span className={`block truncate text-[10px] uppercase tracking-[0.25em] ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{settings.tagline}</span>
      </span>
    </Link>
  );
}
