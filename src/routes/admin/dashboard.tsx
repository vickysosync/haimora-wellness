import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LayoutDashboard, Package, Tags, Leaf, Users, Image as ImageIcon, Home, Info, Inbox, Phone, Settings, LogOut, Menu, X, ExternalLink } from "lucide-react";
import { logout, useAdminSession, DEMO_EMAIL } from "@/lib/auth";
import { AdminSection, type Tab } from "@/components/admin/Sections";
import { LeafMark } from "@/components/site/Logo";

const TABS: { id: Tab; label: string; icon: typeof Package }[] = [
  { id: "overview", label: "Dashboard", icon: LayoutDashboard }, { id: "products", label: "Products", icon: Package },
  { id: "categories", label: "Categories", icon: Tags }, { id: "remedies", label: "Home Remedies", icon: Leaf },
  { id: "founders", label: "Founders", icon: Users }, { id: "gallery", label: "Gallery", icon: ImageIcon },
  { id: "home", label: "Homepage", icon: Home }, { id: "about", label: "About Us", icon: Info },
  { id: "enquiries", label: "Enquiries", icon: Inbox }, { id: "contact", label: "Contact & Social", icon: Phone },
  { id: "settings", label: "Website Settings", icon: Settings },
];

export const Route = createFileRoute("/admin/dashboard")({
  validateSearch: (s: Record<string, unknown>): { tab?: Tab } => {
    const t = s["tab"];
    return typeof t === "string" && TABS.some((x) => x.id === t) ? { tab: t as Tab } : {};
  },
  head: () => ({
    meta: [
      { title: "Admin Dashboard | HAIMORAREMEDIES" },
      { name: "description", content: "Manage the HAIMORAREMEDIES demo website content stored in this browser." },
      { property: "og:title", content: "Admin Dashboard | HAIMORAREMEDIES" },
      { property: "og:description", content: "Manage the HAIMORAREMEDIES demo website content stored in this browser." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const session = useAdminSession();
  const navigate = useNavigate();
  const { tab = "overview" } = Route.useSearch();
  const [open, setOpen] = useState(false);
  useEffect(() => { if (session === false) void navigate({ to: "/admin/login" }); }, [session, navigate]);
  if (!session) return <div className="grid min-h-screen place-items-center text-muted-foreground">Loading…</div>;
  const current = TABS.find((t) => t.id === tab);
  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[260px_1fr]">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground transition-transform lg:sticky lg:top-0 lg:h-screen lg:w-auto lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center gap-3 p-6"><LeafMark className="h-10 w-10" /><div><p className="font-display text-lg">Haimora</p><p className="text-[10px] uppercase tracking-widest opacity-60">Admin Panel</p></div></div>
        <nav className="space-y-1 overflow-y-auto px-3 pb-6">
          {TABS.map(({ id, label, icon: Icon }) => (
            <Link key={id} to="/admin/dashboard" search={id === "overview" ? {} : { tab: id }} onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition ${tab === id ? "bg-sidebar-primary font-semibold text-sidebar-primary-foreground" : "hover:bg-sidebar-accent"}`}>
              <Icon className="h-4 w-4" />{label}
            </Link>
          ))}
        </nav>
      </aside>
      {open && <div className="fixed inset-0 z-40 bg-foreground/40 lg:hidden" onClick={() => setOpen(false)} />}
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-background/95 px-5 py-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => setOpen(true)} aria-label="Open menu" className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground lg:hidden">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
            <p className="font-display text-xl text-primary">{current?.label}</p>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" target="_blank" rel="noreferrer" className="hidden items-center gap-1.5 text-sm text-leaf sm:flex"><ExternalLink className="h-4 w-4" />View site</a>
            <div className="hidden text-right md:block"><p className="text-sm font-semibold">Administrator</p><p className="text-xs text-muted-foreground">{DEMO_EMAIL}</p></div>
            <div className="bg-gold-gradient grid h-10 w-10 place-items-center rounded-full font-semibold text-accent-foreground">A</div>
            <button onClick={() => { logout(); void navigate({ to: "/admin/login" }); }} className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm hover:bg-muted"><LogOut className="h-4 w-4" /><span className="hidden sm:inline">Logout</span></button>
          </div>
        </header>
        <main className="page-enter p-5 md:p-8" key={tab}><AdminSection tab={tab} /></main>
      </div>
    </div>
  );
}
