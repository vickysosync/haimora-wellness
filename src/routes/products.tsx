import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, PackageOpen } from "lucide-react";
import { useSiteData } from "@/lib/store";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
import { PageHero, Reveal, SectionHeading } from "@/components/site/Reveal";
import { ProductCard, ProductDetail } from "@/components/site/ProductCard";
import { Modal } from "@/components/site/Modal";
import type { Product } from "@/lib/types";

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): { category?: string } =>
    typeof search["category"] === "string" ? { category: search["category"] } : {},
  head: () => pageHead("Our Products", "Browse home remedy products, herbal wellness, natural skin care and hair care essentials."),
  component: Products,
});

function Products() {
  const { products, categories } = useSiteData();
  const { category = "All" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [q, setQ] = useState("");
  const [view, setView] = useState<Product | null>(null);
  const list = useMemo(() => products.filter((p) =>
    (category === "All" || p.category === category) &&
    (p.name + p.description + p.category).toLowerCase().includes(q.toLowerCase())), [products, category, q]);
  const featured = products.filter((p) => p.featured).slice(0, 3);
  const setCat = (c: string) => navigate({ to: ".", search: c === "All" ? {} : { category: c }, replace: true, resetScroll: false });

  return (
    <>
      <PageHero eyebrow="Our Products" title="A curated home remedy collection" text="Search and filter our range. All prices and product details are demonstration content." image={IMG.spices} />
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8">
          <SectionHeading eyebrow="Featured" title="Customer favourites" />
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{featured.map((p, i) => <Reveal key={p.id} delay={i * 100}><ProductCard product={p} onView={() => setView(p)} /></Reveal>)}</div>
        </section>
      )}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading eyebrow="Catalogue" title="All products" />
        <div className="mt-10 flex flex-col gap-5">
          <label className="relative mx-auto w-full max-w-lg">
            <span className="sr-only">Search products</span>
            <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" className="w-full rounded-full border border-input bg-card py-4 pl-14 pr-5 shadow-soft outline-hidden focus:border-leaf" />
          </label>
          <div className="flex flex-wrap justify-center gap-2">
            {["All", ...categories.map((c) => c.name)].map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${category === c ? "bg-primary text-primary-foreground shadow-soft" : "bg-card text-foreground hover:bg-secondary"}`}>{c}</button>
            ))}
          </div>
        </div>
        {list.length ? (
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((p) => <ProductCard key={p.id} product={p} onView={() => setView(p)} />)}</div>
        ) : (
          <div className="mt-16 rounded-3xl bg-card p-14 text-center shadow-soft"><PackageOpen className="mx-auto h-10 w-10 text-muted-foreground" /><p className="mt-4 text-lg text-primary">No products found</p><p className="text-sm text-muted-foreground">Try another search or category.</p></div>
        )}
      </section>
      <Modal open={!!view} onClose={() => setView(null)} wide title="Product details">{view && <ProductDetail product={view} />}</Modal>
    </>
  );
}
