import Image from "next/image";
import Link from "next/link";

import { AddToCartButton } from "@/components/commerce/AddToCartButton";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { formatCurrency, getCategoryBySlug } from "@/lib/catalog";
import type { Product } from "@/types/store";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const category = getCategoryBySlug(product.categorySlug);

  return (
    <article className="group overflow-hidden rounded-[28px] border border-ink/6 bg-surface shadow-[0_18px_50px_rgba(31,28,24,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_64px_rgba(31,28,24,0.1)]">
      <Link className="block" href={`/products/${product.slug}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-surface-strong">
          <Image
            alt={product.name}
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            src={product.image}
          />
          {product.badge && <Badge className="absolute left-4 top-4">{product.badge}</Badge>}
        </div>
      </Link>
      <div className="space-y-4 p-5">
        <div className="space-y-2">
          {category && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {category.name}
            </p>
          )}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-ink">{product.name}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{product.subtitle}</p>
            </div>
            <div className="text-base font-semibold text-ink">{formatCurrency(product.price)}</div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <Link
            className={buttonStyles({ variant: "ghost", size: "sm", className: "px-0" })}
            href={`/products/${product.slug}`}
          >
            View product
          </Link>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
