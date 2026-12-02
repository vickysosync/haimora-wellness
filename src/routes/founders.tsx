import { createFileRoute } from "@tanstack/react-router";
import { useSiteData } from "@/lib/store";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
import { PageHero, Reveal, SectionHeading } from "@/components/site/Reveal";
import { FounderCard } from "@/components/site/FounderCard";

export const Route = createFileRoute("/founders")({
  head: () => pageHead("Our Founders", "Meet the founders of HAIMORAREMEDIES PRIVATE LIMITED: Tushar Vijay Mane, Aditya Uday Vadam and Kunal Sanjay Jadhav."),
  component: Founders,
});

function Founders() {
  const { founders } = useSiteData();
  return (
    <>
      <PageHero eyebrow="Our Founders" title="The people behind Haimora" text="Three founders building a welcoming home remedies destination in Kolhapur." image={IMG.tulsi} />
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading eyebrow="Leadership" title="Meet our founding team" />
        {founders.length === 0 && <p className="mt-12 text-center text-muted-foreground">Founder profiles coming soon.</p>}
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {founders.map((f, i) => <Reveal key={f.id} delay={i * 120}><FounderCard founder={f} /></Reveal>)}
        </div>
      </section>
    </>
  );
}
