"use client";

import Link from "next/link";
import { useState } from "react";

import { OrderSummary } from "@/components/commerce/OrderSummary";
import { useCart } from "@/components/providers/CartProvider";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

function Field({
  label,
  placeholder,
  type = "text",
  defaultValue,
}: {
  label: string;
  placeholder: string;
  type?: string;
  defaultValue?: string;
}) {
  return (
    <label className="space-y-2 text-sm text-muted">
      <span className="font-medium text-ink">{label}</span>
      <Input defaultValue={defaultValue} placeholder={placeholder} type={type} />
    </label>
  );
}

export function CheckoutForm() {
  const { items, summary, clearCart } = useCart();
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const confirmationCode = `CG-${2400 + items.length * 17}`;

  if (submitted) {
    return (
      <div className="rounded-[32px] border border-ink/6 bg-surface p-8 text-center shadow-[0_24px_60px_rgba(31,28,24,0.08)] md:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Order confirmed</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink">Mock checkout complete.</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-muted">
          This confirmation state is frontend-only and is ready to be replaced with your real checkout submission and order APIs.
        </p>
        <div className="mx-auto mt-6 max-w-md rounded-[24px] bg-surface-strong p-5 text-left">
          <p className="text-sm text-muted">Confirmation code</p>
          <p className="mt-1 text-xl font-semibold text-ink">{confirmationCode}</p>
        </div>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            className={buttonStyles({ variant: "secondary", size: "lg" })}
            onClick={() => {
              clearCart();
            }}
            type="button"
          >
            Clear demo cart
          </button>
          <Link className={buttonStyles({ size: "lg" })} href="/shop">
            Return to shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
      <form
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (items.length > 0) {
            setSubmitted(true);
          }
        }}
      >
        <section className="rounded-[28px] border border-ink/6 bg-surface p-6 shadow-[0_18px_50px_rgba(31,28,24,0.06)]">
          <h2 className="text-xl font-semibold text-ink">Contact</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Field defaultValue="Avery" label="First name" placeholder="First name" />
            <Field defaultValue="Morgan" label="Last name" placeholder="Last name" />
            <div className="md:col-span-2">
              <Field defaultValue="avery@example.com" label="Email address" placeholder="Email address" type="email" />
            </div>
            <div className="md:col-span-2">
              <Field defaultValue="(555) 201-9943" label="Phone" placeholder="Phone number" type="tel" />
            </div>
          </div>
        </section>

        <section className="rounded-[28px] border border-ink/6 bg-surface p-6 shadow-[0_18px_50px_rgba(31,28,24,0.06)]">
          <h2 className="text-xl font-semibold text-ink">Shipping</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <Field defaultValue="412 Cedar Avenue" label="Street address" placeholder="Street address" />
            </div>
            <Field defaultValue="Portland" label="City" placeholder="City" />
            <Field defaultValue="Oregon" label="State" placeholder="State" />
            <Field defaultValue="97204" label="ZIP code" placeholder="ZIP code" />
            <Field defaultValue="United States" label="Country" placeholder="Country" />
          </div>
        </section>

        <section className="rounded-[28px] border border-ink/6 bg-surface p-6 shadow-[0_18px_50px_rgba(31,28,24,0.06)]">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-ink">Billing</h2>
            <label className="flex items-center gap-2 text-sm text-muted">
              <input
                checked={sameAsShipping}
                className="h-4 w-4 rounded border-ink/20"
                onChange={(event) => setSameAsShipping(event.target.checked)}
                type="checkbox"
              />
              Same as shipping
            </label>
          </div>
          {!sameAsShipping && (
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <Field label="Billing address" placeholder="Billing address" />
              </div>
              <Field label="City" placeholder="City" />
              <Field label="State" placeholder="State" />
              <Field label="ZIP code" placeholder="ZIP code" />
              <Field label="Country" placeholder="Country" />
            </div>
          )}
        </section>

        <section className="rounded-[28px] border border-ink/6 bg-surface p-6 shadow-[0_18px_50px_rgba(31,28,24,0.06)]">
          <h2 className="text-xl font-semibold text-ink">Delivery & payment</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <label className="rounded-[22px] border border-ink/10 bg-surface-strong p-4 text-sm text-muted">
              <span className="block font-medium text-ink">Standard delivery</span>
              3-5 business days, free over $150
            </label>
            <label className="rounded-[22px] border border-ink/10 bg-surface-strong p-4 text-sm text-muted">
              <span className="block font-medium text-ink">Card placeholder</span>
              Replace with Stripe, Shopify, or your preferred checkout provider
            </label>
          </div>
        </section>

        <Button disabled={items.length === 0} fullWidth size="lg" type="submit">
          {items.length === 0 ? "Add products to continue" : "Place mock order"}
        </Button>
      </form>

      <div className="space-y-6 lg:sticky lg:top-32">
        <OrderSummary items={items} summary={summary} />
        <div className="rounded-[24px] border border-dashed border-ink/10 bg-surface p-5 text-sm leading-7 text-muted">
          This checkout is intentionally frontend-only. It demonstrates structure, spacing, and reusable field styling without locking you into a platform.
        </div>
      </div>
    </div>
  );
}
