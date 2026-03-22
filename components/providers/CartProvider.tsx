"use client";

import { createContext, useContext, useReducer } from "react";

import { getOrderSummary } from "@/lib/catalog";
import type { CartItem, Product } from "@/types/store";

type CartAction =
  | { type: "add"; product: Product; quantity: number }
  | { type: "remove"; slug: string }
  | { type: "update"; slug: string; quantity: number }
  | { type: "clear" };

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (slug: string) => void;
  updateItemQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function cartReducer(state: CartItem[], action: CartAction) {
  switch (action.type) {
    case "add": {
      const existingItem = state.find((item) => item.slug === action.product.slug);

      if (existingItem) {
        return state.map((item) =>
          item.slug === action.product.slug
            ? { ...item, quantity: item.quantity + action.quantity }
            : item,
        );
      }

      return [
        ...state,
        {
          slug: action.product.slug,
          name: action.product.name,
          subtitle: action.product.subtitle,
          image: action.product.image,
          price: action.product.price,
          quantity: action.quantity,
        },
      ];
    }
    case "remove":
      return state.filter((item) => item.slug !== action.slug);
    case "update":
      return state.map((item) =>
        item.slug === action.slug
          ? { ...item, quantity: Math.max(1, action.quantity) }
          : item,
      );
    case "clear":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, []);

  const value: CartContextValue = {
    items,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    addItem: (product, quantity = 1) => dispatch({ type: "add", product, quantity }),
    removeItem: (slug) => dispatch({ type: "remove", slug }),
    updateItemQuantity: (slug, quantity) => dispatch({ type: "update", slug, quantity }),
    clearCart: () => dispatch({ type: "clear" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return {
    ...context,
    summary: getOrderSummary(context.items),
  };
}
