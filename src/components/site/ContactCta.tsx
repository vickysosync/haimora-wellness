import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function ContactCta({ heading, text }: { heading: string; text: string }) {
  return (
    <section className="px-5 pb-24 sm:px-8">
      <Reveal className="bg-leaf-pattern mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-secondary px-8 py-16 text-center md:px-16 md:py-20">
        <h2 className="text-3xl text-primary md:text-5xl">{heading}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-foreground/75">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-lift">Contact Us <ArrowRight className="h-4 w-4" /></Link>
          <Link to="/products" className="inline-flex items-center rounded-full border border-primary px-7 py-4 font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground">Browse Products</Link>
        </div>
      </Reveal>
    </section>
  );
}
