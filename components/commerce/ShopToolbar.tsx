"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

import { buttonStyles } from "@/components/ui/Button";
import { sortOptions } from "@/lib/catalog";
import type { Category, SortOption } from "@/types/store";

type ShopToolbarProps = {
  categories: Category[];
  selectedCategory?: string;
  selectedSort: SortOption;
  resultCount: number;
};

export function ShopToolbar({
  categories,
  selectedCategory,
  selectedSort,
  resultCount,
}: ShopToolbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  function buildHref(category?: string, sort?: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (category) {
      params.set("category", category);
    } else {
      params.delete("category");
    }

    if (sort && sort !== "featured") {
      params.set("sort", sort);
    } else {
      params.delete("sort");
    }

    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  }

  return (
    <div className="mb-8 rounded-[28px] border border-ink/6 bg-surface p-5 shadow-[0_18px_50px_rgba(31,28,24,0.06)] md:p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Browse by category</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link
              className={buttonStyles({
                size: "sm",
                variant: !selectedCategory ? "primary" : "secondary",
              })}
              href={buildHref(undefined, selectedSort)}
            >
              All products
            </Link>
            {categories.map((category) => (
              <Link
                className={buttonStyles({
                  size: "sm",
                  variant: selectedCategory === category.slug ? "primary" : "secondary",
                })}
                href={buildHref(category.slug, selectedSort)}
                key={category.slug}
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
          <p className="text-sm text-muted">
            {resultCount} {resultCount === 1 ? "product" : "products"}
          </p>
          <label className="flex items-center gap-3 text-sm text-muted">
            <span>Sort by</span>
            <select
              className="h-11 rounded-full border border-ink/10 bg-white px-4 text-sm font-medium text-ink outline-none"
              disabled={isPending}
              onChange={(event) => {
                const href = buildHref(selectedCategory, event.target.value);
                startTransition(() => router.push(href));
              }}
              value={selectedSort}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}
