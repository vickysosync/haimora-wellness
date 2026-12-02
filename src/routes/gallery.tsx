import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { useSiteData } from "@/lib/store";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
import { PageHero } from "@/components/site/Reveal";
import { SafeImage } from "@/components/site/SafeImage";

export const Route = createFileRoute("/gallery")({
  head: () => pageHead("Gallery", "Product photography, herbal ingredients and natural wellness imagery from HAIMORAREMEDIES."),
  component: Gallery,
});

function Gallery() {
  const { gallery } = useSiteData();
  const cats = ["All", ...Array.from(new Set(gallery.map((g) => g.category)))];
  const [cat, setCat] = useState("All");
  const [idx, setIdx] = useState<number | null>(null);
  const list = gallery.filter((g) => cat === "All" || g.category === cat);
  const current = idx !== null ? list[idx] : undefined;

  useEffect(() => {
    if (idx === null) return;
    const on = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") setIdx((i) => (i === null ? i : (i + 1) % list.length));
      if (e.key === "ArrowLeft") setIdx((i) => (i === null ? i : (i - 1 + list.length) % list.length));
    };
    document.addEventListener("keydown", on);
    return () => document.removeEventListener("keydown", on);
  }, [idx, list.length]);

  return (
    <>
      <PageHero eyebrow="Gallery" title="A visual journey through nature" text="Products, herbal ingredients, preparation and wellness moments." image={IMG.lifestyle} />
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="flex flex-wrap justify-center gap-2">
          {cats.map((c) => <button key={c} onClick={() => setCat(c)} className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${cat === c ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary"}`}>{c}</button>)}
        </div>
        {list.length === 0 && <p className="mt-16 text-center text-muted-foreground">No images in this category yet.</p>}
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {list.map((g, i) => (
            <button key={g.id} onClick={() => setIdx(i)} className="group relative mb-5 block w-full overflow-hidden rounded-3xl shadow-soft">
              <SafeImage src={g.image} alt={g.title} className={`w-full object-cover transition duration-700 group-hover:scale-110 ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]"}`} />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-primary/85 via-transparent to-transparent p-6 opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="flex w-full items-center justify-between text-left text-primary-foreground"><div><p className="text-[11px] uppercase tracking-widest text-accent">{g.category}</p><p className="font-display text-xl">{g.title}</p></div><Expand className="h-5 w-5" /></div>
              </div>
            </button>
          ))}
        </div>
      </section>
      {current && idx !== null && (
        <div className="page-enter fixed inset-0 z-[70] flex items-center justify-center bg-foreground/90 p-4 backdrop-blur" role="dialog" aria-label="Image viewer">
          <button aria-label="Close" onClick={() => setIdx(null)} className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-background/15 text-background hover:bg-background/25"><X /></button>
          <button aria-label="Previous" onClick={() => setIdx((idx - 1 + list.length) % list.length)} className="absolute left-3 grid h-12 w-12 place-items-center rounded-full bg-background/15 text-background hover:bg-background/25 sm:left-6"><ChevronLeft /></button>
          <figure className="max-w-5xl">
            <SafeImage src={current.image} alt={current.title} loading="eager" className="max-h-[80vh] w-auto rounded-2xl object-contain" />
            <figcaption className="mt-4 text-center text-background"><span className="font-display text-xl">{current.title}</span> <span className="text-sm text-background/60">· {current.category}</span></figcaption>
          </figure>
          <button aria-label="Next" onClick={() => setIdx((idx + 1) % list.length)} className="absolute right-3 grid h-12 w-12 place-items-center rounded-full bg-background/15 text-background hover:bg-background/25 sm:right-6"><ChevronRight /></button>
        </div>
      )}
    </>
  );
}
