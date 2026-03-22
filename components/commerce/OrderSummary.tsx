import type { ReactNode } from "react";

import { formatCurrency } from "@/lib/catalog";
import type { CartItem, OrderSummaryData } from "@/types/store";

type OrderSummaryProps = {
  items: CartItem[];
  summary: OrderSummaryData;
  title?: string;
  action?: ReactNode;
  showItems?: boolean;
};

export function OrderSummary({
  items,
  summary,
  title = "Order summary",
  action,
  showItems = true,
}: OrderSummaryProps) {
  return (
    <aside className="rounded-[28px] border border-ink/6 bg-surface p-6 shadow-[0_20px_60px_rgba(31,28,24,0.08)]">
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
      {showItems && (
        <div className="mt-6 space-y-4 border-b border-ink/6 pb-6">
          {items.length === 0 && <p className="text-sm text-muted">Your cart is currently empty.</p>}
          {items.map((item) => (
            <div className="flex items-start justify-between gap-4" key={item.slug}>
              <div>
                <p className="text-sm font-medium text-ink">
                  {item.name} x{item.quantity}
                </p>
                <p className="mt-1 text-sm text-muted">{item.subtitle}</p>
              </div>
              <p className="text-sm font-medium text-ink">
                {formatCurrency(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>
      )}
      <div className="mt-6 space-y-4 text-sm">
        <div className="flex items-center justify-between text-muted">
          <span>Subtotal</span>
          <span className="text-ink">{formatCurrency(summary.subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-muted">
          <span>Shipping</span>
          <span className="text-ink">
            {summary.shipping === 0 && summary.subtotal > 0 ? "Free" : formatCurrency(summary.shipping)}
          </span>
        </div>
        <div className="flex items-center justify-between text-muted">
          <span>Estimated tax</span>
          <span className="text-ink">{formatCurrency(summary.taxes)}</span>
        </div>
        <div className="flex items-center justify-between border-t border-ink/6 pt-4 text-base font-semibold text-ink">
          <span>Total</span>
          <span>{formatCurrency(summary.total)}</span>
        </div>
      </div>
      {action && <div className="mt-6">{action}</div>}
    </aside>
  );
}
