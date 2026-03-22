import type { FooterColumn, LinkItem } from "@/types/store";

export const brandName = "Common Goods";
export const brandTagline = "Neutral storefront template";
export const announcement =
  "Free shipping over $150 and a clean product-first layout that adapts across categories.";

export const navigation: LinkItem[] = [
  { label: "Shop", href: "/shop" },
  { label: "Home & Living", href: "/shop?category=home-living" },
  { label: "Gift Ideas", href: "/shop?category=thoughtful-gifts" },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Browse",
    links: [
      { label: "All products", href: "/shop" },
      { label: "Everyday Style", href: "/shop?category=everyday-style" },
      { label: "Ritual & Care", href: "/shop?category=ritual-care" },
    ],
  },
  {
    title: "Checkout Flow",
    links: [
      { label: "View cart", href: "/cart" },
      { label: "Checkout", href: "/checkout" },
      { label: "Sign in / Sign up", href: "/auth" },
    ],
  },
  {
    title: "Template Notes",
    links: [
      { label: "Featured collection", href: "/shop?sort=featured" },
      { label: "Newsletter section", href: "/#newsletter" },
      { label: "Homepage categories", href: "/#categories" },
    ],
  },
];

export const authBenefits = [
  "Reuse the same visual language for customer accounts later.",
  "Keep sign-in and sign-up in one adaptable, low-friction layout.",
  "Swap the copy and connect your real auth provider when ready.",
];
