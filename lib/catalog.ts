import { categories } from "@/data/categories";
import { featuredProductSlugs } from "@/data/home";
import { products } from "@/data/products";
import type { CartItem, OrderSummaryData, Product, SortOption } from "@/types/store";

export const sortOptions: Array<{ value: SortOption; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
];

export function getAllProducts() {
  return products;
}

export function getAllCategories() {
  return categories;
}

export function getCategoryBySlug(slug?: string | null) {
  if (!slug) {
    return null;
  }

  return categories.find((category) => category.slug === slug) ?? null;
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug) ?? null;
}

export function getFeaturedProducts(limit = 4) {
  const featuredProducts = featuredProductSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((product): product is Product => product !== null);

  return featuredProducts.slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter((candidate) => candidate.slug !== product.slug)
    .sort((left, right) => {
      const leftCategoryScore = left.categorySlug === product.categorySlug ? 1 : 0;
      const rightCategoryScore = right.categorySlug === product.categorySlug ? 1 : 0;

      if (leftCategoryScore !== rightCategoryScore) {
        return rightCategoryScore - leftCategoryScore;
      }

      return Number(Boolean(right.featured)) - Number(Boolean(left.featured));
    })
    .slice(0, limit);
}

export function normalizeSearchParam(value?: string | string[]) {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

export function normalizeSortOption(value?: string): SortOption {
  const matched = sortOptions.find((option) => option.value === value);
  return matched?.value ?? "featured";
}

export function getFilteredProducts({
  category,
  sort,
}: {
  category?: string;
  sort?: string;
}) {
  const selectedSort = normalizeSortOption(sort);

  const filtered = category
    ? products.filter((product) => product.categorySlug === category)
    : [...products];

  switch (selectedSort) {
    case "price-asc":
      return filtered.sort((left, right) => left.price - right.price);
    case "price-desc":
      return filtered.sort((left, right) => right.price - left.price);
    case "name-asc":
      return filtered.sort((left, right) => left.name.localeCompare(right.name));
    case "featured":
    default:
      return filtered.sort((left, right) => {
        const leftFeatured = left.featured ? 1 : 0;
        const rightFeatured = right.featured ? 1 : 0;

        if (leftFeatured !== rightFeatured) {
          return rightFeatured - leftFeatured;
        }

        return left.name.localeCompare(right.name);
      });
  }
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getOrderSummary(items: CartItem[]): OrderSummaryData {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal === 0 ? 0 : subtotal >= 150 ? 0 : 12;
  const taxes = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + shipping + taxes;

  return {
    subtotal,
    shipping,
    taxes,
    total,
  };
}
