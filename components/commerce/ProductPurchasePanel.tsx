"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { useCart } from "@/components/providers/CartProvider";
import { Button } from "@/components/ui/Button";
import { QuantityControl } from "@/components/ui/QuantityControl";
import type { Product } from "@/types/store";

type ProductPurchasePanelProps = {
  product: Product;
};

export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  const [quantity, setQuantity] = useState(1);
  const [isPending, startTransition] = useTransition();
  const { addItem } = useCart();
  const router = useRouter();

  return (
    <div className="rounded-[28px] border border-ink/6 bg-surface p-6 shadow-[0_18px_50px_rgba(31,28,24,0.08)]">
      <p className="text-sm leading-7 text-muted">
        Add this item to the cart or jump directly into the checkout template flow.
      </p>
      <div className="mt-5">
        <QuantityControl
          onDecrease={() => setQuantity((current) => Math.max(1, current - 1))}
          onIncrease={() => setQuantity((current) => current + 1)}
          value={quantity}
        />
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button fullWidth onClick={() => addItem(product, quantity)} size="lg">
          Add to cart
        </Button>
        <Button
          fullWidth
          onClick={() => {
            addItem(product, quantity);
            startTransition(() => router.push("/checkout"));
          }}
          size="lg"
          variant="secondary"
        >
          {isPending ? "Opening checkout..." : "Buy now"}
        </Button>
      </div>
      <div className="mt-5 rounded-[22px] bg-surface-strong p-4 text-sm leading-7 text-muted">
        <p>Free shipping on orders over $150.</p>
        <p>Local mock data only. Connect your cart, inventory, and checkout provider when adapting the template.</p>
      </div>
    </div>
  );
}
