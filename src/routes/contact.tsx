import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { useSiteData, upsertItem, newId } from "@/lib/store";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
import { PageHero, Reveal } from "@/components/site/Reveal";
import { validateEnquiry, type EnquiryInput } from "@/lib/validation";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact Us", "Get in touch with HAIMORAREMEDIES PRIVATE LIMITED in Kolhapur, Maharashtra."),
  component: Contact,
});

const empty: EnquiryInput = { name: "", email: "", phone: "", subject: "", message: "" };

function Contact() {
  const { contact } = useSiteData();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryInput, string>>>({});
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateEnquiry(form);
    setErrors(errs);
    if (Object.keys(errs).length) { setStatus("err"); return; }
    upsertItem("enquiries", { ...form, id: newId(), status: "New", createdAt: new Date().toISOString() }, `New enquiry from ${form.name}`);
    setForm(empty);
    setStatus("ok");
  };

  const cards = [
    { icon: MapPin, t: "Visit Us", d: contact.address },
    { icon: Phone, t: "Call Us", d: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    { icon: Mail, t: "Email Us", d: contact.email, href: `mailto:${contact.email}` },
    { icon: Clock, t: "Business Hours", d: contact.hours },
  ];
  const field = (k: keyof EnquiryInput, label: string, type = "text") => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-primary">{label}</span>
      {k === "message" ? (
        <textarea rows={5} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className={`w-full rounded-2xl border bg-background px-4 py-3 outline-hidden focus:border-leaf ${errors[k] ? "border-destructive" : "border-input"}`} />
      ) : (
        <input type={type} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className={`w-full rounded-2xl border bg-background px-4 py-3 outline-hidden focus:border-leaf ${errors[k] ? "border-destructive" : "border-input"}`} />
      )}
      {errors[k] && <span className="mt-1 block text-xs text-destructive">{errors[k]}</span>}
    </label>
  );

  return (
    <>
      <PageHero eyebrow="Contact Us" title="We'd love to hear from you" text={`HAIMORAREMEDIES PRIVATE LIMITED · ${contact.address}`} image={IMG.skincare} />
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, t, d, href }, i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="h-full rounded-3xl bg-card p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                <div className="bg-gold-gradient grid h-12 w-12 place-items-center rounded-2xl text-accent-foreground"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-5 text-lg text-primary">{t}</h3>
                {href ? <a href={href} className="mt-1 block break-words text-sm text-muted-foreground hover:text-leaf">{d}</a> : <p className="mt-1 text-sm text-muted-foreground">{d}</p>}
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-[3fr_2fr]">
          <form onSubmit={submit} noValidate className="rounded-[2rem] bg-card p-7 shadow-soft md:p-10">
            <h2 className="text-3xl text-primary">Send an enquiry</h2>
            <p className="mt-2 text-sm text-muted-foreground">Fields marked are required. We'll respond as soon as possible.</p>
            {status === "ok" && <p className="mt-5 flex items-center gap-2 rounded-2xl bg-secondary/60 p-4 text-sm text-primary"><CheckCircle2 className="h-5 w-5" />Thank you! Your enquiry has been received.</p>}
            {status === "err" && <p className="mt-5 flex items-center gap-2 rounded-2xl bg-destructive/10 p-4 text-sm text-destructive"><AlertCircle className="h-5 w-5" />Please correct the highlighted fields.</p>}
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {field("name", "Full Name *")}{field("email", "Email *", "email")}{field("phone", "Phone *", "tel")}{field("subject", "Subject *")}
              <div className="sm:col-span-2">{field("message", "Message *")}</div>
            </div>
            <button type="submit" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-lift"><Send className="h-4 w-4" />Send Message</button>
          </form>
          <div className="overflow-hidden rounded-[2rem] shadow-soft">
            <iframe title="Kolhapur location map" src="https://www.google.com/maps?q=Kolhapur,Maharashtra,India&output=embed" className="h-full min-h-[420px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  );
}
