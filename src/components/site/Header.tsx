import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Our Products" },
  { to: "/home-remedies", label: "Home Remedies" },
  { to: "/founders", label: "Our Founders" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const solid = scrolled || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "bg-background/95 shadow-soft backdrop-blur-md" : "bg-transparent"}`}>
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 sm:px-8 lg:flex lg:justify-between">
        <Logo light={!solid} />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.slice(0, 6).map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
              className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${solid ? "text-foreground hover:text-leaf" : "text-primary-foreground/85 hover:text-primary-foreground"}`}
              activeProps={{ className: "!text-accent after:absolute after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-accent" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/contact" className="bg-gold-gradient hidden rounded-full px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift sm:inline-flex">
            Contact Us
          </Link>
          <button onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}
            className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${solid ? "bg-primary text-primary-foreground" : "bg-primary-foreground/15 text-primary-foreground"}`}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="page-enter border-t border-border bg-background px-5 pb-6 pt-2 lg:hidden" aria-label="Mobile">
          {NAV.map((n, i) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }}
              className="flex items-center justify-between border-b border-border/60 py-3.5 font-display text-xl text-primary"
              activeProps={{ className: "!text-accent" }}>
              {n.label}<span className="text-xs text-muted-foreground">0{i + 1}</span>
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="bg-gold-gradient mt-5 flex justify-center rounded-full py-3 font-semibold text-accent-foreground">Contact Us</Link>
        </nav>
      )}
    </header>
  );
}
