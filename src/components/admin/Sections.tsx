import { Link } from "@tanstack/react-router";
import { Package, Tags, Leaf, Image as ImageIcon, Inbox, Plus, Clock, RotateCcw } from "lucide-react";
import { useSiteData, upsertItem, removeItem, updateData, resetDemoData } from "@/lib/store";
import type { Category, Founder, GalleryImage, Product, Remedy, SiteData } from "@/lib/types";
import { CrudModule } from "./CrudModule";
import { ContentForm } from "./ContentForm";
import { Enquiries, StatusBadge } from "./Enquiries";
import type { FieldDef, Rec } from "./fields";

export type Tab = "overview" | "products" | "categories" | "remedies" | "founders" | "gallery" | "home" | "about" | "enquiries" | "contact" | "settings";

function Overview() {
  const d = useSiteData();
  const stats = [
    { label: "Total Products", n: d.products.length, icon: Package, tab: "products" },
    { label: "Total Categories", n: d.categories.length, icon: Tags, tab: "categories" },
    { label: "Total Remedies", n: d.remedies.length, icon: Leaf, tab: "remedies" },
    { label: "Gallery Images", n: d.gallery.length, icon: ImageIcon, tab: "gallery" },
    { label: "Total Enquiries", n: d.enquiries.length, icon: Inbox, tab: "enquiries" },
  ] as const;
  return (
    <div>
      <h2 className="text-3xl text-primary">Welcome back</h2>
      <p className="text-sm text-muted-foreground">Here's an overview of your website content.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map(({ label, n, icon: Icon, tab }) => (
          <Link key={label} to="/admin/dashboard" search={{ tab }} className="group rounded-3xl bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
            <div className="bg-gold-gradient grid h-11 w-11 place-items-center rounded-xl text-accent-foreground"><Icon className="h-5 w-5" /></div>
            <p className="mt-4 font-display text-4xl text-primary">{n}</p>
            <p className="text-sm text-muted-foreground">{label}</p>
          </Link>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {([["products", "Add Product"], ["remedies", "Add Remedy"], ["gallery", "Add Gallery Image"], ["home", "Edit Homepage"]] as const).map(([tab, l]) => (
          <Link key={tab} to="/admin/dashboard" search={{ tab }} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:shadow-lift"><Plus className="h-4 w-4" />{l}</Link>
        ))}
        <button onClick={() => { if (confirm("Reset all website content to the original demo data? This cannot be undone.")) resetDemoData(); }} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm"><RotateCcw className="h-4 w-4" />Reset demo data</button>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-card p-6 shadow-soft">
          <h3 className="text-xl text-primary">Recent enquiries</h3>
          {d.enquiries.length === 0 ? <p className="mt-4 text-sm text-muted-foreground">No enquiries yet.</p> : (
            <ul className="mt-4 divide-y divide-border">{d.enquiries.slice(0, 5).map((e) => <li key={e.id} className="flex items-center justify-between gap-3 py-3"><div className="min-w-0"><p className="truncate font-medium">{e.name}</p><p className="truncate text-xs text-muted-foreground">{e.subject}</p></div><StatusBadge s={e.status} /></li>)}</ul>
          )}
        </div>
        <div className="rounded-3xl bg-card p-6 shadow-soft">
          <h3 className="text-xl text-primary">Recent updates</h3>
          {d.activity.length === 0 ? <p className="mt-4 text-sm text-muted-foreground">No changes yet. Updates you make will be listed here.</p> : (
            <ul className="mt-4 divide-y divide-border">{d.activity.slice(0, 6).map((a) => <li key={a.id} className="flex items-center gap-3 py-3 text-sm"><Clock className="h-4 w-4 shrink-0 text-leaf" /><span className="min-w-0 flex-1 truncate">{a.text}</span><span className="text-xs text-muted-foreground">{new Date(a.at).toLocaleString()}</span></li>)}</ul>
          )}
        </div>
      </div>
    </div>
  );
}

const saveSection = <K extends "home" | "about" | "contact" | "settings">(key: K, label: string) => (v: Rec) =>
  updateData((d) => ({ ...d, [key]: { ...d[key], ...v } as SiteData[K] }), `Updated ${label}`);

export function AdminSection({ tab }: { tab: Tab }) {
  const d = useSiteData();
  const catNames = d.categories.map((c) => c.name);
  switch (tab) {
    case "products": {
      const fields: FieldDef[] = [
        { key: "name", label: "Product name", type: "text", required: true },
        { key: "category", label: "Category", type: "select", options: catNames, required: true },
        { key: "price", label: "Demo price (₹)", type: "number", required: true },
        { key: "featured", label: "Featured product (shown on homepage)", type: "checkbox" },
        { key: "description", label: "Short description", type: "textarea", required: true },
        { key: "details", label: "Full details", type: "textarea" },
        { key: "image", label: "Product image", type: "image" },
      ];
      return <CrudModule<Product> title="Products" singular="Product" items={d.products} fields={fields} titleKey="name" subtitleKey="category" imageKey="image"
        blank={{ name: "", category: catNames[0] ?? "", price: 0, description: "", details: "", image: "", featured: false }}
        onSave={(p, n) => upsertItem("products", p, `${n ? "Added" : "Updated"} product “${p.name}”`)} onDelete={(p) => removeItem("products", p.id, `Deleted product “${p.name}”`)} />;
    }
    case "categories":
      return <CrudModule<Category> title="Categories" singular="Category" items={d.categories} titleKey="name" subtitleKey="description" imageKey="image"
        fields={[{ key: "name", label: "Category name", type: "text", required: true }, { key: "description", label: "Description", type: "textarea" }, { key: "image", label: "Category image", type: "image" }]}
        blank={{ name: "", description: "", image: "" }}
        onSave={(c, n) => updateData((s) => {
          const old = s.categories.find((x) => x.id === c.id);
          const categories = n ? [...s.categories, c] : s.categories.map((x) => (x.id === c.id ? c : x));
          const products = old && old.name !== c.name ? s.products.map((p) => (p.category === old.name ? { ...p, category: c.name } : p)) : s.products;
          return { ...s, categories, products };
        }, `${n ? "Added" : "Updated"} category “${c.name}”`)}
        onDelete={(c) => removeItem("categories", c.id, `Deleted category “${c.name}”`)} />;
    case "remedies":
      return <CrudModule<Remedy> title="Home Remedies" singular="Remedy" items={d.remedies} titleKey="title" subtitleKey="category" imageKey="image"
        fields={[
          { key: "title", label: "Title", type: "text", required: true },
          { key: "category", label: "Category", type: "text", required: true, suggestions: ["Traditional Herbal Remedies", "Everyday Skin Care", "Hair Care Remedies", "Herbal Ingredients", "Natural Wellness Inspiration"] },
          { key: "description", label: "Short description", type: "textarea", required: true },
          { key: "ingredients", label: "Ingredients", type: "textarea" },
          { key: "content", label: "General information (Read More)", type: "textarea", help: "Keep information general and educational. Avoid medical or treatment claims." },
          { key: "image", label: "Image", type: "image" },
        ]}
        blank={{ title: "", category: "Traditional Herbal Remedies", description: "", ingredients: "", content: "", image: "" }}
        onSave={(r, n) => upsertItem("remedies", r, `${n ? "Added" : "Updated"} remedy “${r.title}”`)} onDelete={(r) => removeItem("remedies", r.id, `Deleted remedy “${r.title}”`)} />;
    case "founders":
      return <CrudModule<Founder> title="Founders" singular="Founder" items={d.founders} titleKey="name" subtitleKey="designation" imageKey="image"
        fields={[{ key: "name", label: "Full name", type: "text", required: true }, { key: "designation", label: "Designation", type: "text" }, { key: "bio", label: "Biography", type: "textarea" }, { key: "image", label: "Profile image", type: "image", help: "Leave empty to show an elegant initials placeholder." }]}
        blank={{ name: "", designation: "Co-Founder", bio: "", image: "" }}
        onSave={(f, n) => upsertItem("founders", f, `${n ? "Added" : "Updated"} founder “${f.name}”`)} onDelete={(f) => removeItem("founders", f.id, `Deleted founder “${f.name}”`)} />;
    case "gallery":
      return <CrudModule<GalleryImage> title="Gallery" singular="Image" items={d.gallery} titleKey="title" subtitleKey="category" imageKey="image"
        fields={[{ key: "title", label: "Title", type: "text", required: true }, { key: "category", label: "Gallery category", type: "text", required: true, suggestions: Array.from(new Set(d.gallery.map((g) => g.category))), help: "Pick an existing category or type a new one." }, { key: "image", label: "Image", type: "image", required: true }]}
        blank={{ title: "", category: "Product Photography", image: "" }}
        onSave={(g, n) => upsertItem("gallery", g, `${n ? "Added" : "Updated"} gallery image “${g.title}”`)} onDelete={(g) => removeItem("gallery", g.id, `Deleted gallery image “${g.title}”`)} />;
    case "home":
      return <ContentForm title="Homepage" description="Edit hero, introduction, banners and which sections are shown. Featured products are chosen in Products." value={d.home as unknown as Rec} onSave={saveSection("home", "homepage")}
        fields={[
          { key: "heroHeading", label: "Hero heading", type: "text", required: true }, { key: "ctaPrimary", label: "Primary button text", type: "text", required: true },
          { key: "heroText", label: "Hero description", type: "textarea" }, { key: "ctaSecondary", label: "Secondary button text", type: "text", required: true },
          { key: "heroImage", label: "Hero banner image", type: "image" },
          { key: "introTitle", label: "Introduction title", type: "text" }, { key: "introText", label: "Company introduction", type: "textarea" },
          { key: "bannerHeading", label: "Promo banner heading", type: "text" }, { key: "bannerText", label: "Promo banner text", type: "textarea" }, { key: "bannerImage", label: "Promo banner image", type: "image" },
          { key: "contactCtaHeading", label: "Contact section heading", type: "text" }, { key: "contactCtaText", label: "Contact section text", type: "textarea" },
          { key: "showCategories", label: "Show categories section", type: "checkbox" }, { key: "showFeatured", label: "Show featured products", type: "checkbox" },
          { key: "showWhyUs", label: "Show Why Choose Us", type: "checkbox" }, { key: "showFounders", label: "Show founders preview", type: "checkbox" },
          { key: "showBanner", label: "Show wellness banner", type: "checkbox" }, { key: "showGallery", label: "Show gallery preview", type: "checkbox" },
        ]} />;
    case "about":
      return <ContentForm title="About Us" description="Content shown on the About Us page." value={d.about as unknown as Rec} onSave={saveSection("about", "About Us")}
        fields={[{ key: "intro", label: "Company introduction", type: "textarea", required: true }, { key: "overview", label: "Business overview", type: "textarea" }, { key: "journey", label: "Our journey", type: "textarea" }, { key: "vision", label: "Vision", type: "textarea" }, { key: "mission", label: "Mission", type: "textarea" }, { key: "values", label: "Values (one per line)", type: "textarea" }, { key: "approach", label: "Our approach", type: "textarea" }, { key: "image", label: "About image", type: "image" }]} />;
    case "contact":
      return <ContentForm title="Contact & Social" description="Used on the Contact page, footer and floating buttons." value={d.contact as unknown as Rec} onSave={saveSection("contact", "contact details")}
        fields={[{ key: "address", label: "Company address", type: "text", required: true }, { key: "phone", label: "Phone number", type: "text" }, { key: "email", label: "Email", type: "text" }, { key: "hours", label: "Business hours", type: "text" }, { key: "instagram", label: "Instagram URL", type: "text" }, { key: "whatsapp", label: "WhatsApp number (country code, digits only)", type: "text", help: "e.g. 919800000000" }, { key: "businessInfo", label: "Business information", type: "textarea" }]} />;
    case "settings":
      return <ContentForm title="Website Settings" description="Brand name, logo and footer." value={d.settings as unknown as Rec} onSave={saveSection("settings", "website settings")}
        fields={[{ key: "siteTitle", label: "Website title", type: "text", required: true }, { key: "tagline", label: "Logo subtitle", type: "text" }, { key: "footerText", label: "Footer description", type: "textarea" }, { key: "copyright", label: "Copyright text", type: "text" }, { key: "logo", label: "Logo (leave empty for the leaf emblem)", type: "image" }]} />;
    case "enquiries":
      return <Enquiries />;
    default:
      return <Overview />;
  }
}
