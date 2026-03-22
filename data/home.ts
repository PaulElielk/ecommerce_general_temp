import type { HeroContent, NewsletterContent, PromoContent, ValueBlock } from "@/types/store";

export const heroContent: HeroContent = {
  eyebrow: "Seasonal storefront",
  title: "A calm, adaptable template for modern everyday retail.",
  description:
    "Built to present products clearly, guide discovery naturally, and stay flexible enough for clothing, gifting, home, beauty-light wellness, and local online shops.",
  primaryCta: {
    label: "Shop the collection",
    href: "/shop",
  },
  secondaryCta: {
    label: "Browse categories",
    href: "#categories",
  },
  image: "/images/placeholders/hero-storefront.svg",
  stats: [
    { label: "Template mood", value: "Neutral and premium" },
    { label: "Built for", value: "Multi-category retail" },
    { label: "Setup", value: "Swap colors, copy, images" },
  ],
};

export const featuredProductSlugs = [
  "linen-weekend-throw",
  "ceramic-aroma-diffuser",
  "canvas-market-tote",
  "stoneware-sharing-set",
];

export const valueSections: ValueBlock[] = [
  {
    eyebrow: "Flexible storytelling",
    title: "Editorial enough to feel considered, simple enough to stay usable.",
    description:
      "The layout uses a few calm story modules to create rhythm around products without drifting into a fashion editorial or a crowded marketplace.",
    bullets: [
      "Balanced image and copy blocks",
      "Easy category discovery without dense filters",
      "Reusable sections for many client types",
    ],
    cta: {
      label: "Explore the shop",
      href: "/shop",
    },
    image: "/images/placeholders/promo-collection.svg",
    alignment: "left",
  },
  {
    eyebrow: "Clean merchandising",
    title: "Made to help products feel approachable, useful, and easy to imagine.",
    description:
      "Cards, grids, and detail views keep the product at the center while using soft surfaces, measured spacing, and warm-neutral accents to avoid sterile minimalism.",
    bullets: [
      "Reusable product card system",
      "Simple value callouts and related products",
      "Room for badges, subtitles, and bundle stories",
    ],
    cta: {
      label: "View featured items",
      href: "/shop?sort=featured",
    },
    image: "/images/placeholders/category-home.svg",
    alignment: "right",
  },
];

export const promoContent: PromoContent = {
  eyebrow: "Collection spotlight",
  title: "Bundle home, care, and gifting stories into one seasonal edit.",
  description:
    "Use this banner for a launch, a featured collection, or a lightweight promotional message without overpowering the rest of the catalog.",
  cta: {
    label: "Open the edit",
    href: "/shop?category=thoughtful-gifts",
  },
  image: "/images/placeholders/promo-collection.svg",
};

export const newsletterContent: NewsletterContent = {
  title: "Keep the template ready for announcements, drops, and client updates.",
  description:
    "A simple newsletter block gives the homepage a conversion moment without turning the layout into a loud campaign page.",
  placeholder: "Email address",
  disclaimer: "No backend connected here. Replace with your email platform when you adapt the template.",
};
