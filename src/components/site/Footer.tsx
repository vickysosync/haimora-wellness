import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, MessageCircle, Phone, Lock } from "lucide-react";
import { useSiteData } from "@/lib/store";
import { Logo } from "./Logo";
import { NAV } from "./Header";

export function Footer() {
  const { contact, settings, categories } = useSiteData();
  return (
    <footer className="bg-leaf-pattern relative bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed text-primary-foreground/70">{settings.footerText}</p>
          <div className="mt-6 flex gap-3">
            <a href={contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/20 transition hover:border-accent hover:text-accent"><Instagram className="h-4 w-4" /></a>
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/20 transition hover:border-accent hover:text-accent"><MessageCircle className="h-4 w-4" /></a>
          </div>
        </div>
        <div>
          <h4 className="mb-5 text-lg text-accent">Explore</h4>
          <ul className="space-y-2.5 text-sm text-primary-foreground/75">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="transition hover:text-accent">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-5 text-lg text-accent">Categories</h4>
          <ul className="space-y-2.5 text-sm text-primary-foreground/75">
            {categories.map((c) => <li key={c.id}><Link to="/products" search={{ category: c.name }} className="transition hover:text-accent">{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-5 text-lg text-accent">Get in Touch</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/75">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{contact.address}</li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href={`tel:${contact.phone}`}>{contact.phone}</a></li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href={`mailto:${contact.email}`} className="break-all">{contact.email}</a></li>
          </ul>
          <Link to="/admin/login" className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 px-4 py-2 text-xs uppercase tracking-widest transition hover:border-accent hover:text-accent"><Lock className="h-3.5 w-3.5" />Admin Login</Link>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-primary-foreground/60 sm:px-8 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {settings.copyright}</p>
          <p>Designed and development by SOSynch Ai Tech</p>
        </div>
      </div>
    </footer>
  );
}
