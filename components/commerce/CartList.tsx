"use client";

import Image from "next/image";

import { useCart } from "@/components/providers/CartProvider";
import { Button } from "@/components/ui/Button";
import { QuantityControl } from "@/components/ui/QuantityControl";
import { formatCurrency } from "@/lib/catalog";

export function CartList() {
  const { items, removeItem, updateItemQuantity } = useCart();

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <article
          className="grid gap-4 rounded-[28px] border border-ink/6 bg-surface p-4 shadow-[0_18px_50px_rgba(31,28,24,0.06)] md:grid-cols-[160px_1fr]"
          key={item.slug}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-surface-strong">
            <Image alt={item.name} className="object-cover" fill sizes="160px" src={item.image} />
          </div>
          <div className="flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-ink">{item.name}</h2>
                <p className="mt-1 max-w-xl text-sm leading-7 text-muted">{item.subtitle}</p>
              </div>
              <p className="text-base font-semibold text-ink">
                {formatCurrency(item.price * item.quantity)}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <QuantityControl
                onDecrease={() => updateItemQuantity(item.slug, Math.max(1, item.quantity - 1))}
                onIncrease={() => updateItemQuantity(item.slug, item.quantity + 1)}
                value={item.quantity}
              />
              <Button onClick={() => removeItem(item.slug)} size="sm" variant="ghost">
                Remove
              </Button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
