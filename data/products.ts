import type { Product } from "@/types/store";

export const products: Product[] = [
  {
    slug: "linen-weekend-throw",
    name: "Linen Weekend Throw",
    subtitle: "Soft woven layer for sofa, bed, or travel",
    description:
      "A breathable throw with a relaxed drape and understated texture. Styled to sit comfortably in home, gift, or lifestyle assortments.",
    price: 78,
    badge: "Best Seller",
    categorySlug: "home-living",
    image: "/images/placeholders/product-01.svg",
    images: [
      "/images/placeholders/product-01.svg",
      "/images/placeholders/product-06.svg",
      "/images/placeholders/product-08.svg",
    ],
    highlights: ["Lightweight woven finish", "Neutral palette for easy pairing", "Works across living and bedroom edits"],
    featured: true,
  },
  {
    slug: "ceramic-aroma-diffuser",
    name: "Ceramic Aroma Diffuser",
    subtitle: "Compact tabletop piece with warm matte finish",
    description:
      "An easy, everyday diffuser concept with a friendly profile and soft mineral tone. Built for self-care, home, and gifting collections.",
    price: 64,
    badge: "New",
    categorySlug: "ritual-care",
    image: "/images/placeholders/product-02.svg",
    images: [
      "/images/placeholders/product-02.svg",
      "/images/placeholders/product-05.svg",
      "/images/placeholders/product-07.svg",
    ],
    highlights: ["Clean countertop footprint", "Soft ceramic look", "Ideal anchor item for care bundles"],
    featured: true,
  },
  {
    slug: "canvas-market-tote",
    name: "Canvas Market Tote",
    subtitle: "Structured everyday carryall",
    description:
      "A roomy tote silhouette that feels practical and polished. Neutral enough for apparel, gifting, and general store merchandising.",
    price: 52,
    categorySlug: "everyday-style",
    image: "/images/placeholders/product-03.svg",
    images: [
      "/images/placeholders/product-03.svg",
      "/images/placeholders/product-04.svg",
      "/images/placeholders/product-08.svg",
    ],
    highlights: ["Wide base for easy packing", "Minimal trim detail", "Flexible staple for many verticals"],
    featured: true,
  },
  {
    slug: "stoneware-sharing-set",
    name: "Stoneware Sharing Set",
    subtitle: "Four-piece tabletop bundle",
    description:
      "A modular serving set designed to feel calm, useful, and slightly elevated without leaning formal or niche.",
    price: 96,
    badge: "Staff Pick",
    categorySlug: "home-living",
    image: "/images/placeholders/product-04.svg",
    images: [
      "/images/placeholders/product-04.svg",
      "/images/placeholders/product-01.svg",
      "/images/placeholders/product-06.svg",
    ],
    highlights: ["Stackable silhouettes", "Natural stone-inspired tones", "Good fit for bundle and gifting stories"],
    featured: true,
  },
  {
    slug: "botanical-hand-balm",
    name: "Botanical Hand Balm",
    subtitle: "Daily moisture essential with light herbal scent",
    description:
      "A gentle care item that works as a single product or part of a ritual set. The packaging direction stays clean and adaptable.",
    price: 24,
    categorySlug: "ritual-care",
    image: "/images/placeholders/product-05.svg",
    images: [
      "/images/placeholders/product-05.svg",
      "/images/placeholders/product-02.svg",
      "/images/placeholders/product-07.svg",
    ],
    highlights: ["Travel-friendly size", "Soft apothecary styling", "Easy add-on for checkout and gifting"],
  },
  {
    slug: "cedar-serving-board",
    name: "Cedar Serving Board",
    subtitle: "Everyday kitchen piece with rounded edge",
    description:
      "A warm wood serving board that reads useful, giftable, and easy to merchandise across food-adjacent or home categories.",
    price: 58,
    categorySlug: "home-living",
    image: "/images/placeholders/product-06.svg",
    images: [
      "/images/placeholders/product-06.svg",
      "/images/placeholders/product-04.svg",
      "/images/placeholders/product-01.svg",
    ],
    highlights: ["Rounded profile", "Friendly natural material story", "Suitable for housewarming-style edits"],
  },
  {
    slug: "woven-storage-basket",
    name: "Woven Storage Basket",
    subtitle: "Textural organizer for shelves, bath, or entry",
    description:
      "A utility-forward basket with a soft handmade feel. Useful for home, organization, and local-store assortments.",
    price: 42,
    badge: "Limited Run",
    categorySlug: "home-living",
    image: "/images/placeholders/product-07.svg",
    images: [
      "/images/placeholders/product-07.svg",
      "/images/placeholders/product-06.svg",
      "/images/placeholders/product-02.svg",
    ],
    highlights: ["Flexible storage story", "Soft structured silhouette", "Adds texture to otherwise minimal edits"],
  },
  {
    slug: "daily-ritual-gift-kit",
    name: "Daily Ritual Gift Kit",
    subtitle: "Care-forward set with ready-to-wrap presentation",
    description:
      "A bundled concept that demonstrates how the template supports gift shops, local stores, and curated seasonal drops.",
    price: 88,
    badge: "Gift Edit",
    categorySlug: "thoughtful-gifts",
    image: "/images/placeholders/product-08.svg",
    images: [
      "/images/placeholders/product-08.svg",
      "/images/placeholders/product-05.svg",
      "/images/placeholders/product-02.svg",
    ],
    highlights: ["Pre-bundled storytelling format", "Works for promotions or holiday edits", "Balanced mix of care and home appeal"],
    featured: true,
  },
];
