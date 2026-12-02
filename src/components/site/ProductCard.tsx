import type { Product } from "@/lib/types";
import { SafeImage } from "./SafeImage";

export const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function ProductCard({ product, onView }: { product: Product; onView: () => void }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition duration-500 hover:-translate-y-2 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden">
        <SafeImage src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-leaf">{product.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl text-primary">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div><span className="text-xl font-semibold text-primary">{formatPrice(product.price)}</span><span className="ml-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">demo price</span></div>
          <button onClick={onView} className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary transition hover:bg-primary hover:text-primary-foreground">View Details</button>
        </div>
      </div>
    </article>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  return (
    <div className="grid md:grid-cols-2">
      <SafeImage src={product.image} alt={product.name} className="aspect-square h-full w-full object-cover md:rounded-l-3xl" loading="eager" />
      <div className="p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">{product.category}</p>
        <h3 className="mt-2 text-3xl text-primary">{product.name}</h3>
        <p className="mt-4 text-2xl font-semibold text-primary">{formatPrice(product.price)} <span className="text-xs font-normal uppercase tracking-wider text-muted-foreground">demo price</span></p>
        <p className="mt-4 leading-relaxed text-muted-foreground">{product.description}</p>
        <p className="mt-3 leading-relaxed text-foreground">{product.details}</p>
        <p className="mt-6 rounded-2xl bg-muted p-4 text-xs text-muted-foreground">Demonstration listing. Product information is general and not medical advice. Online purchasing is not available.</p>
      </div>
    </div>
  );
}
