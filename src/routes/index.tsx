import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Leaf, Sparkles, PackageCheck, HeartHandshake, Compass, Sun } from "lucide-react";
import { useSiteData } from "@/lib/store";
import { pageHead } from "@/lib/seo";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { SafeImage } from "@/components/site/SafeImage";
import { ProductCard, ProductDetail } from "@/components/site/ProductCard";
import { Modal } from "@/components/site/Modal";
import { FounderCard } from "@/components/site/FounderCard";
import type { Product } from "@/lib/types";
import { ContactCta } from "@/components/site/ContactCta";

export const Route = createFileRoute("/")({
  head: () => pageHead("Nature's Wisdom, Everyday Wellness", "HAIMORAREMEDIES PRIVATE LIMITED — a Kolhapur retail destination for home remedy products and natural wellness essentials."),
  component: Index,
});

const WHY = [
  { icon: Leaf, title: "Home Remedy Product Collection", text: "A wide range of familiar home remedy essentials under one roof." },
  { icon: Sparkles, title: "Natural Wellness Inspiration", text: "Products inspired by nature and traditional Indian wisdom." },
  { icon: PackageCheck, title: "Carefully Presented Product Range", text: "Clear information and thoughtful presentation for every product." },
  { icon: HeartHandshake, title: "Customer-Focused Approach", text: "Friendly guidance to help you find what you are looking for." },
  { icon: Compass, title: "Convenient Product Discovery", text: "Browse by category and discover products with ease." },
  { icon: Sun, title: "Everyday Wellness Essentials", text: "Simple staples for mindful, natural daily routines." },
];

function Index() {
  const { home, products, categories, founders, gallery, about } = useSiteData();
  const [view, setView] = useState<Product | null>(null);
  const featured = products.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-primary">
        <img src={home.heroImage} alt="Natural herbal home remedy ingredients" fetchPriority="high" className="slow-zoom absolute inset-0 h-full w-full object-cover" />
        <div className="bg-hero-overlay absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-32 sm:px-8">
          <p className="page-enter mb-5 inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-primary-foreground backdrop-blur">
            <Leaf className="h-3.5 w-3.5 text-accent" /> Kolhapur · Maharashtra
          </p>
          <h1 className="page-enter max-w-3xl text-5xl leading-[1.05] text-primary-foreground sm:text-6xl md:text-7xl">{home.heroHeading}</h1>
          <p className="page-enter mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80">{home.heroText}</p>
          <div className="page-enter mt-10 flex flex-wrap gap-4">
            <Link to="/products" className="bg-gold-gradient group inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-accent-foreground shadow-lift transition hover:-translate-y-0.5">
              {home.ctaPrimary}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link to="/about" className="inline-flex items-center rounded-full border border-primary-foreground/40 px-7 py-4 font-semibold text-primary-foreground backdrop-blur transition hover:bg-primary-foreground hover:text-primary">
              {home.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 md:grid-cols-2 md:py-32">
        <Reveal className="relative">
          <SafeImage src={about.image} alt="Traditional herb preparation" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-lift" />
          <div className="absolute -bottom-6 -right-4 hidden rounded-3xl bg-card p-6 shadow-lift sm:block">
            <p className="font-display text-4xl text-accent">100%</p>
            <p className="text-sm text-muted-foreground">Home remedy focused</p>
          </div>
        </Reveal>
        <div>
          <SectionHeading center={false} eyebrow="Welcome to Haimora" title={home.introTitle} />
          <Reveal delay={150}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{home.introText}</p>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-lift">
              Read More <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {home.showCategories && (
        <section className="bg-muted/60 py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="Our Product Categories" title="Explore nature's collection" text="Six thoughtfully organised categories to help you discover the essentials you need." />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((c, i) => (
                <Reveal key={c.id} delay={(i % 3) * 120}>
                  <Link to="/products" search={{ category: c.name }} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl shadow-soft">
                    <SafeImage src={c.image} alt={c.name} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7">
                      <h3 className="text-2xl text-primary-foreground">{c.name}</h3>
                      <p className="mt-2 text-sm text-primary-foreground/80">{c.description}</p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">Explore <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {home.showFeatured && featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <SectionHeading eyebrow="Featured Products" title="Loved essentials" text="A selection from our collection. All product details and prices shown are for demonstration." />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => <Reveal key={p.id} delay={(i % 3) * 120}><ProductCard product={p} onView={() => setView(p)} /></Reveal>)}
          </div>
          <div className="mt-12 text-center"><Link to="/products" className="inline-flex items-center gap-2 font-semibold text-leaf hover:text-primary">View all products <ArrowRight className="h-4 w-4" /></Link></div>
        </section>
      )}

      {home.showWhyUs && (
        <section className="bg-leaf-pattern bg-primary py-24 text-primary-foreground md:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">Why Choose Us</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl">A thoughtful approach to everyday wellness</h2>
            </Reveal>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHY.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={(i % 3) * 120}>
                  <div className="group h-full rounded-3xl border border-primary-foreground/10 bg-primary-foreground/5 p-8 transition duration-500 hover:-translate-y-1 hover:border-accent/50 hover:bg-primary-foreground/10">
                    <div className="bg-gold-gradient grid h-14 w-14 place-items-center rounded-2xl text-accent-foreground transition group-hover:rotate-6"><Icon className="h-6 w-6" /></div>
                    <h3 className="mt-6 text-xl">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {home.showFounders && (
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <SectionHeading eyebrow="Our Founders" title="The people behind Haimora" />
          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {founders.map((f, i) => <Reveal key={f.id} delay={i * 120}><FounderCard founder={f} compact /></Reveal>)}
          </div>
          <div className="mt-12 text-center"><Link to="/founders" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:shadow-lift">Meet Our Founders <ArrowRight className="h-4 w-4" /></Link></div>
        </section>
      )}

      {home.showBanner && (
        <section className="relative overflow-hidden">
          <SafeImage src={home.bannerImage} alt="Lush botanical garden" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-primary/65" />
          <Reveal className="relative mx-auto max-w-4xl px-5 py-28 text-center sm:px-8 md:py-40">
            <Leaf className="mx-auto h-10 w-10 text-accent" />
            <h2 className="mt-6 text-4xl leading-tight text-primary-foreground md:text-6xl">{home.bannerHeading}</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80">{home.bannerText}</p>
          </Reveal>
        </section>
      )}

      {home.showGallery && gallery.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <SectionHeading eyebrow="Gallery" title="Moments from nature" />
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.slice(0, 6).map((g, i) => (
              <Reveal key={g.id} delay={(i % 4) * 100} className={i === 0 ? "col-span-2 row-span-2" : ""}>
                <div className="group h-full overflow-hidden rounded-3xl">
                  <SafeImage src={g.image} alt={g.title} className={`h-full w-full object-cover transition duration-700 group-hover:scale-110 ${i === 0 ? "aspect-square" : "aspect-[4/3]"}`} />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center"><Link to="/gallery" className="inline-flex items-center gap-2 rounded-full border border-primary px-7 py-3.5 font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground">View Gallery <ArrowRight className="h-4 w-4" /></Link></div>
        </section>
      )}

      <ContactCta heading={home.contactCtaHeading} text={home.contactCtaText} />

      <Modal open={!!view} onClose={() => setView(null)} wide title="Product details">{view && <ProductDetail product={view} />}</Modal>
    </>
  );
}

