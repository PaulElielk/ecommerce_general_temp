"use client";

import { useState } from "react";

import { useCart } from "@/components/providers/CartProvider";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/types/store";

type AddToCartButtonProps = {
  product: Product;
  quantity?: number;
  label?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function AddToCartButton({
  product,
  quantity = 1,
  label = "Add to cart",
  variant = "secondary",
  className,
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [wasAdded, setWasAdded] = useState(false);

  return (
    <Button
      className={className}
      onClick={() => {
        addItem(product, quantity);
        setWasAdded(true);
        window.setTimeout(() => setWasAdded(false), 1200);
      }}
      size="sm"
      variant={variant}
    >
      {wasAdded ? "Added" : label}
    </Button>
  );
}
