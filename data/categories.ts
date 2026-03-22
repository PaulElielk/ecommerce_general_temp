import type { Category } from "@/types/store";

export const categories: Category[] = [
  {
    slug: "everyday-style",
    name: "Everyday Style",
    description: "Soft accessories and easy staples that fit a broad range of retail catalogs.",
    featuredLabel: "Wearable essentials",
    image: "/images/placeholders/category-style.svg",
  },
  {
    slug: "home-living",
    name: "Home & Living",
    description: "Layered home pieces with calm textures, simple silhouettes, and approachable warmth.",
    featuredLabel: "Home staples",
    image: "/images/placeholders/category-home.svg",
  },
  {
    slug: "ritual-care",
    name: "Ritual & Care",
    description: "Light wellness and self-care products with a clean presentation and gentle tone.",
    featuredLabel: "Daily rituals",
    image: "/images/placeholders/category-care.svg",
  },
  {
    slug: "thoughtful-gifts",
    name: "Thoughtful Gifts",
    description: "Flexible bundles and giftable goods for seasonal edits, promotions, and curated sets.",
    featuredLabel: "Gift-ready picks",
    image: "/images/placeholders/category-gifts.svg",
  },
];
