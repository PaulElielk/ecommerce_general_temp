import Link from "next/link";

import { buttonStyles } from "@/components/ui/Button";

export default function StoreNotFound() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-[32px] border border-ink/6 bg-surface p-10 text-center shadow-[0_24px_60px_rgba(31,28,24,0.08)]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Product unavailable</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink">
          We couldn’t find that item in the catalog.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-muted">
          Try another product or browse the full shop view to keep exploring the storefront template.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link className={buttonStyles({ size: "lg" })} href="/shop">
            Browse products
          </Link>
          <Link className={buttonStyles({ size: "lg", variant: "secondary" })} href="/">
            Back to homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
