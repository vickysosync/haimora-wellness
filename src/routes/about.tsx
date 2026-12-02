import { createFileRoute } from "@tanstack/react-router";
import { Eye, Target, Leaf } from "lucide-react";
import { useSiteData } from "@/lib/store";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
import { PageHero, Reveal, SectionHeading } from "@/components/site/Reveal";
import { SafeImage } from "@/components/site/SafeImage";
import { ContactCta } from "@/components/site/ContactCta";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us", "Learn about HAIMORAREMEDIES PRIVATE LIMITED, a home remedies retail business in Kolhapur, Maharashtra."),
  component: About,
});

function About() {
  const { about } = useSiteData();
  const values = about.values.split("\n").map((v) => v.trim()).filter(Boolean);
  return (
    <>
      <PageHero eyebrow="About Us" title="Rooted in nature, shaped by tradition" text={about.intro} image={IMG.ingredients} />
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 md:grid-cols-2">
        <Reveal><SafeImage src={about.image} alt="Home remedy preparation" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-lift" /></Reveal>
        <div className="space-y-10">
          <div><SectionHeading center={false} eyebrow="Business Overview" title="Who we are" /><Reveal><p className="mt-5 text-lg leading-relaxed text-muted-foreground">{about.overview}</p></Reveal></div>
          <Reveal className="border-l-2 border-accent pl-6"><h3 className="text-2xl text-primary">Our Journey</h3><p className="mt-3 leading-relaxed text-muted-foreground">{about.journey}</p></Reveal>
        </div>
      </section>
      <section className="bg-muted/60 py-24">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 sm:px-8 md:grid-cols-2">
          {[{ icon: Eye, t: "Our Vision", d: about.vision }, { icon: Target, t: "Our Mission", d: about.mission }].map(({ icon: Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 120}>
              <div className="h-full rounded-3xl bg-card p-10 shadow-soft">
                <div className="bg-gold-gradient grid h-14 w-14 place-items-center rounded-2xl text-accent-foreground"><Icon className="h-6 w-6" /></div>
                <h3 className="mt-6 text-3xl text-primary">{t}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading eyebrow="Our Values" title="What guides us" />
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {values.map((v, i) => <Reveal key={v} delay={i * 80}><span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 font-medium text-primary shadow-soft"><Leaf className="h-4 w-4 text-leaf" />{v}</span></Reveal>)}
        </div>
      </section>
      <section className="relative overflow-hidden">
        <SafeImage src={IMG.tea} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-primary/80" />
        <Reveal className="relative mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Our Approach</p>
          <h2 className="mt-4 text-3xl text-primary-foreground md:text-5xl">How we choose home remedy products</h2>
          <p className="mt-6 text-lg leading-relaxed text-primary-foreground/80">{about.approach}</p>
        </Reveal>
      </section>
      <div className="pt-24"><ContactCta heading="Explore our collection" text="Browse our product range or get in touch with our Kolhapur team." /></div>
    </>
  );
}
