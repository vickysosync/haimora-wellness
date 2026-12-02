export type Product = { id: string; name: string; category: string; price: number; description: string; details: string; image: string; featured: boolean };
export type Category = { id: string; name: string; description: string; image: string };
export type Remedy = { id: string; title: string; category: string; description: string; ingredients: string; content: string; image: string };
export type Founder = { id: string; name: string; designation: string; bio: string; image: string };
export type GalleryImage = { id: string; title: string; category: string; image: string };
export type EnquiryStatus = "New" | "In Progress" | "Resolved";
export type Enquiry = { id: string; name: string; email: string; phone: string; subject: string; message: string; status: EnquiryStatus; createdAt: string };
export type HomeContent = {
  heroHeading: string; heroText: string; heroImage: string; ctaPrimary: string; ctaSecondary: string;
  introTitle: string; introText: string; bannerHeading: string; bannerText: string; bannerImage: string;
  contactCtaHeading: string; contactCtaText: string;
  showCategories: boolean; showFeatured: boolean; showWhyUs: boolean; showFounders: boolean; showBanner: boolean; showGallery: boolean;
};
export type AboutContent = { intro: string; overview: string; journey: string; vision: string; mission: string; values: string; approach: string; image: string };
export type ContactInfo = { address: string; phone: string; email: string; instagram: string; whatsapp: string; hours: string; businessInfo: string };
export type SiteSettings = { siteTitle: string; tagline: string; logo: string; footerText: string; copyright: string };
export type Activity = { id: string; text: string; at: string };
export type SiteData = {
  products: Product[]; categories: Category[]; remedies: Remedy[]; founders: Founder[]; gallery: GalleryImage[]; enquiries: Enquiry[];
  home: HomeContent; about: AboutContent; contact: ContactInfo; settings: SiteSettings; activity: Activity[];
};
