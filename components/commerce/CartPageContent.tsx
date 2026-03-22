"use client";

import Link from "next/link";

import { CartList } from "@/components/commerce/CartList";
import { OrderSummary } from "@/components/commerce/OrderSummary";
import { useCart } from "@/components/providers/CartProvider";
import { buttonStyles } from "@/components/ui/Button";

export function CartPageContent() {
  const { items, summary } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-[32px] border border-dashed border-ink/12 bg-surface p-10 text-center shadow-[0_18px_50px_rgba(31,28,24,0.06)]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Cart is empty</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink">
          Start with a few products to preview the flow.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-8 text-muted">
          This template keeps the cart lightweight and interactive, so you can swap in real commerce logic later without changing the page structure.
        </p>
        <div className="mt-8">
          <Link className={buttonStyles({ size: "lg" })} href="/shop">
            Browse the shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
      <CartList />
      <div className="lg:sticky lg:top-32">
        <OrderSummary
          action={
            <Link className={buttonStyles({ fullWidth: true, size: "lg" })} href="/checkout">
              Proceed to checkout
            </Link>
          }
          items={items}
          showItems={false}
          summary={summary}
        />
      </div>
    </div>
  );
}
