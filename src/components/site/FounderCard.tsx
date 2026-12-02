import type { Founder } from "@/lib/types";
import { SafeImage } from "./SafeImage";

const initials = (n: string) => n.split(/\s+/).filter(Boolean).map((w) => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join("");

export function FounderPortrait({ founder, className = "" }: { founder: Founder; className?: string }) {
  if (founder.image) return <SafeImage src={founder.image} alt={founder.name} className={`object-cover ${className}`} />;
  return (
    <div className={`bg-leaf-pattern relative grid place-items-center bg-primary ${className}`} aria-label={`${founder.name} portrait placeholder`}>
      <svg viewBox="0 0 100 100" className="absolute bottom-0 h-3/4 w-3/4 opacity-25" aria-hidden><circle cx="50" cy="38" r="20" fill="var(--sage)" /><path d="M10 100c4-26 20-38 40-38s36 12 40 38z" fill="var(--sage)" /></svg>
      <span className="relative font-display text-5xl text-accent">{initials(founder.name)}</span>
    </div>
  );
}

export function FounderCard({ founder, compact = false }: { founder: Founder; compact?: boolean }) {
  return (
    <article className="group h-full overflow-hidden rounded-3xl bg-card shadow-soft transition duration-500 hover:-translate-y-2 hover:shadow-lift">
      <div className="overflow-hidden">
        <FounderPortrait founder={founder} className="aspect-[4/4] w-full transition duration-700 group-hover:scale-105" />
      </div>
      <div className="p-7 text-center">
        <h3 className="text-xl tracking-wide text-primary">{founder.name}</h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.25em] text-accent">{founder.designation}</p>
        {!compact && <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{founder.bio}</p>}
      </div>
    </article>
  );
}
