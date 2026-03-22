import Link from "next/link";

import { CategoryCard } from "@/components/commerce/CategoryCard";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { Hero } from "@/components/sections/Hero";
import { NewsletterSignup } from "@/components/sections/NewsletterSignup";
import { PromoBanner } from "@/components/sections/PromoBanner";
import { ValueSplit } from "@/components/sections/ValueSplit";
import { buttonStyles } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { categories } from "@/data/categories";
import { heroContent, newsletterContent, promoContent, valueSections } from "@/data/home";
import { getFeaturedProducts } from "@/lib/catalog";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      <Hero content={heroContent} />

      <Section
        action={
          <Link className={buttonStyles({ variant: "secondary" })} href="/shop">
            View all products
          </Link>
        }
        description="A few clear entry points help the homepage feel balanced and flexible across industries."
        eyebrow="Category showcase"
        id="categories"
        title="Start with adaptable categories that can shift with the business."
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard category={category} key={category.slug} />
          ))}
        </div>
      </Section>

      <Section
        action={
          <Link className={buttonStyles({ variant: "secondary" })} href="/shop?sort=featured">
            Shop featured
          </Link>
        }
        description="Use this section for best sellers, seasonal launches, or any small edit you want to highlight without crowding the layout."
        eyebrow="Featured products"
        title="A product grid that stays clean, warm, and easy to re-theme."
      >
        <ProductGrid products={featuredProducts} />
      </Section>

      {valueSections.map((block) => (
        <ValueSplit block={block} key={block.title} />
      ))}

      <PromoBanner content={promoContent} />
      <NewsletterSignup content={newsletterContent} />
    </>
  );
}
