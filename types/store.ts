export type LinkItem = {
  label: string;
  href: string;
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  featuredLabel: string;
  image: string;
};

export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  badge?: string;
  categorySlug: string;
  image: string;
  images: string[];
  highlights: string[];
  featured?: boolean;
};

export type HeroStat = {
  label: string;
  value: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
  image: string;
  stats: HeroStat[];
};

export type PromoContent = {
  eyebrow: string;
  title: string;
  description: string;
  cta: LinkItem;
  image: string;
};

export type ValueBlock = {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  cta: LinkItem;
  image: string;
  alignment: "left" | "right";
};

export type NewsletterContent = {
  title: string;
  description: string;
  placeholder: string;
  disclaimer: string;
};

export type FooterColumn = {
  title: string;
  links: LinkItem[];
};

export type CartItem = {
  slug: string;
  name: string;
  subtitle: string;
  image: string;
  price: number;
  quantity: number;
};

export type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

export type OrderSummaryData = {
  subtotal: number;
  shipping: number;
  taxes: number;
  total: number;
};
