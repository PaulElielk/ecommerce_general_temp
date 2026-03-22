import { ProductGrid } from "@/components/commerce/ProductGrid";
import { ShopToolbar } from "@/components/commerce/ShopToolbar";
import { Section } from "@/components/ui/Section";
import { categories } from "@/data/categories";
import {
  getCategoryBySlug,
  getFilteredProducts,
  normalizeSearchParam,
  normalizeSortOption,
} from "@/lib/catalog";

type ShopPageProps = {
  searchParams: Promise<{
    category?: string | string[];
    sort?: string | string[];
  }>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const resolvedSearchParams = await searchParams;
  const selectedCategory = normalizeSearchParam(resolvedSearchParams.category);
  const selectedSort = normalizeSortOption(normalizeSearchParam(resolvedSearchParams.sort));
  const activeCategory = getCategoryBySlug(selectedCategory);
  const filteredProducts = getFilteredProducts({
    category: activeCategory?.slug,
    sort: selectedSort,
  });

  return (
    <>
      <Section
        className="pb-8"
        description={
          activeCategory
            ? activeCategory.description
            : "A reusable catalog view with a clear product grid, category support, and URL-driven sorting."
        }
        eyebrow="Shop"
        title={activeCategory ? activeCategory.name : "Browse the full collection"}
      >
        <div className="rounded-[32px] border border-ink/6 bg-[linear-gradient(160deg,#faf8f4_0%,#efebe4_100%)] p-6 shadow-[0_24px_60px_rgba(31,28,24,0.08)] md:p-8">
          <p className="max-w-2xl text-base leading-8 text-muted">
            The filters and sort state are reflected in the URL so the template can support shareable category views without extra dependencies.
          </p>
        </div>
      </Section>

      <Section className="pt-0">
        <ShopToolbar
          categories={categories}
          resultCount={filteredProducts.length}
          selectedCategory={activeCategory?.slug}
          selectedSort={selectedSort}
        />

        {filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} />
        ) : (
          <div className="rounded-[32px] border border-dashed border-ink/12 bg-surface p-10 text-center">
            <h2 className="text-2xl font-semibold text-ink">No products match this view yet.</h2>
            <p className="mt-3 text-base leading-8 text-muted">
              Try another category or sort option. This empty state is ready for your real catalog edge cases.
            </p>
          </div>
        )}
      </Section>
    </>
  );
}
