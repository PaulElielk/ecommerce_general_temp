import Image from "next/image";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/Button";
import type { Category } from "@/types/store";

type CategoryCardProps = {
  category: Category;
};

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-ink/6 bg-surface shadow-[0_20px_50px_rgba(31,28,24,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(31,28,24,0.09)]">
      <Link className="block" href={`/shop?category=${category.slug}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-surface-strong">
          <Image
            alt={category.name}
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            src={category.image}
          />
        </div>
      </Link>
      <div className="space-y-3 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          {category.featuredLabel}
        </p>
        <h3 className="text-xl font-semibold text-ink">{category.name}</h3>
        <p className="text-sm leading-7 text-muted">{category.description}</p>
        <Link
          className={buttonStyles({ variant: "ghost", size: "sm", className: "px-0" })}
          href={`/shop?category=${category.slug}`}
        >
          Browse category
        </Link>
      </div>
    </article>
  );
}
