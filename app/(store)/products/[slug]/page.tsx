import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductGallery } from "@/components/commerce/ProductGallery";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { ProductPurchasePanel } from "@/components/commerce/ProductPurchasePanel";
import { Badge } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { formatCurrency, getProductBySlug, getRelatedProducts } from "@/lib/catalog";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = categories.find((item) => item.slug === product.categorySlug);
  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/shop">Shop</Link>
          {category && (
            <>
              <span>/</span>
              <Link href={`/shop?category=${category.slug}`}>{category.name}</Link>
            </>
          )}
          <span>/</span>
          <span className="text-ink">{product.name}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <ProductGallery images={product.images} name={product.name} />

          <div className="space-y-6">
            <div className="space-y-4">
              {product.badge && <Badge>{product.badge}</Badge>}
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
                  {category?.name}
                </p>
                <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
                  {product.name}
                </h1>
                <p className="mt-3 text-lg leading-8 text-muted">{product.subtitle}</p>
              </div>
              <p className="text-3xl font-semibold text-ink">{formatCurrency(product.price)}</p>
              <p className="max-w-2xl text-base leading-8 text-muted">{product.description}</p>
            </div>

            <ProductPurchasePanel product={product} />

            <div className="rounded-[28px] border border-ink/6 bg-surface p-6 shadow-[0_18px_50px_rgba(31,28,24,0.06)]">
              <h2 className="text-xl font-semibold text-ink">Why it works in this template</h2>
              <ul className="mt-4 space-y-3">
                {product.highlights.map((highlight) => (
                  <li className="flex items-start gap-3 text-sm leading-7 text-ink" key={highlight}>
                    <span className="mt-2 h-2 w-2 rounded-full bg-accent-strong" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Section
        className="pt-4"
        description="Keep the customer moving with a compact related-products strip that reuses the same card system."
        eyebrow="Related products"
        title="Pair this item with nearby categories or similar shapes."
      >
        <ProductGrid products={relatedProducts} />
      </Section>
    </>
  );
}
