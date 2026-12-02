import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Info, BookOpen } from "lucide-react";
import { useSiteData } from "@/lib/store";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
import { PageHero, Reveal } from "@/components/site/Reveal";
import { SafeImage } from "@/components/site/SafeImage";
import { Modal } from "@/components/site/Modal";
import type { Remedy } from "@/lib/types";

export const Route = createFileRoute("/home-remedies")({
  head: () => pageHead("Home Remedies", "General information about traditional Indian home remedies, herbal ingredients and everyday wellness rituals."),
  component: Remedies,
});

const Disclaimer = () => (
  <p className="flex gap-3 rounded-2xl bg-secondary/50 p-4 text-sm text-foreground/80"><Info className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />For general educational purposes only. This is not medical advice and does not replace consultation with a qualified healthcare professional.</p>
);

function Remedies() {
  const { remedies } = useSiteData();
  const cats = ["All", ...Array.from(new Set(remedies.map((r) => r.category)))];
  const [cat, setCat] = useState("All");
  const [view, setView] = useState<Remedy | null>(null);
  const list = remedies.filter((r) => cat === "All" || r.category === cat);
  return (
    <>
      <PageHero eyebrow="Home Remedies" title="Traditional wisdom, explained simply" text="Explore time-honoured home remedy rituals, ingredients and everyday wellness inspiration." image={IMG.remedies} />
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Disclaimer />
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {cats.map((c) => <button key={c} onClick={() => setCat(c)} className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${cat === c ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary"}`}>{c}</button>)}
        </div>
        {list.length === 0 && <p className="mt-16 text-center text-muted-foreground">No remedies published yet.</p>}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {list.map((r, i) => (
            <Reveal key={r.id} delay={(i % 2) * 120}>
              <article className="group grid h-full overflow-hidden rounded-3xl bg-card shadow-soft transition duration-500 hover:shadow-lift sm:grid-cols-[2fr_3fr]">
                <div className="overflow-hidden"><SafeImage src={r.image} alt={r.title} className="aspect-[4/3] h-full w-full object-cover transition duration-700 group-hover:scale-110 sm:aspect-auto" /></div>
                <div className="flex flex-col p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{r.category}</p>
                  <h3 className="mt-2 text-2xl text-primary">{r.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{r.description}</p>
                  <button onClick={() => setView(r)} className="mt-5 inline-flex items-center gap-2 self-start font-semibold text-leaf transition hover:text-primary"><BookOpen className="h-4 w-4" />Read More</button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <Modal open={!!view} onClose={() => setView(null)} wide title="Remedy details">
        {view && (
          <div>
            <SafeImage src={view.image} alt={view.title} className="aspect-[21/9] w-full rounded-t-3xl object-cover" loading="eager" />
            <div className="space-y-5 p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">{view.category}</p>
              <h3 className="text-3xl text-primary">{view.title}</h3>
              <p className="text-muted-foreground">{view.description}</p>
              {view.ingredients && <div><h4 className="text-lg text-primary">Ingredients</h4><p className="mt-1 text-foreground">{view.ingredients}</p></div>}
              <div><h4 className="text-lg text-primary">General information</h4><p className="mt-1 leading-relaxed text-foreground">{view.content}</p></div>
              <Disclaimer />
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
