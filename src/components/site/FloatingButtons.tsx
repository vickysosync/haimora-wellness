import { Instagram, MessageCircle, Phone } from "lucide-react";
import { useSiteData } from "@/lib/store";

export function FloatingButtons() {
  const { contact } = useSiteData();
  const items = [
    { label: "Instagram", href: contact.instagram, icon: Instagram, cls: "bg-instagram", ext: true },
    { label: "WhatsApp", href: `https://wa.me/${contact.whatsapp}`, icon: MessageCircle, cls: "bg-whatsapp", ext: true },
    { label: "Call Us", href: `tel:${contact.phone.replace(/\s/g, "")}`, icon: Phone, cls: "bg-call", ext: false },
  ];
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      {items.map(({ label, href, icon: Icon, cls, ext }) => (
        <a key={label} href={href} aria-label={label} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}
          className={`group relative grid h-12 w-12 place-items-center rounded-full text-primary-foreground shadow-lift ring-2 ring-background transition duration-300 hover:-translate-y-1 hover:scale-110 sm:h-14 sm:w-14 ${cls}`}>
          <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">{label}</span>
        </a>
      ))}
    </div>
  );
}
