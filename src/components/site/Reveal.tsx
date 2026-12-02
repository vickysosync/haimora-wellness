import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { el.classList.add("is-visible"); io.disconnect(); }
      }),
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function SectionHeading({ eyebrow, title, text, center = true }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 className="text-3xl leading-tight text-primary sm:text-4xl md:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{text}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text: string; image: string }) {
  return (
    <section className="relative overflow-hidden bg-primary">
      <img src={image} alt="" className="slow-zoom absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      <div className="bg-hero-overlay absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-36 sm:px-8 md:pb-28 md:pt-44">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl leading-tight text-primary-foreground sm:text-5xl md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg text-primary-foreground/80">{text}</p>
      </div>
    </section>
  );
}
