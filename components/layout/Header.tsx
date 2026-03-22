"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { useCart } from "@/components/providers/CartProvider";
import { buttonStyles } from "@/components/ui/Button";
import { announcement, brandName, brandTagline, navigation } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/6 bg-surface/90 backdrop-blur">
      <div className="border-b border-ink/6 bg-surface-strong/80">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-3 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted sm:px-6 lg:px-8">
          {announcement}
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link className="shrink-0" href="/">
          <div className="text-base font-semibold tracking-[0.14em] text-ink uppercase">{brandName}</div>
          <div className="text-xs text-muted">{brandTagline}</div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => {
            const isActive = pathname === item.href || (item.href.startsWith("/shop") && pathname === "/shop");

            return (
              <Link
                className={cn(
                  "text-sm font-medium text-muted transition hover:text-ink",
                  isActive && "text-ink",
                )}
                href={item.href}
                key={item.label}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link className={buttonStyles({ variant: "ghost", size: "sm" })} href="/auth">
            Sign in
          </Link>
          <Link className={buttonStyles({ variant: "secondary", size: "sm" })} href="/cart">
            Cart ({itemCount})
          </Link>
        </div>

        <button
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white text-sm font-medium text-ink md:hidden"
          onClick={() => setIsOpen((open) => !open)}
          type="button"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-ink/6 bg-surface px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navigation.map((item) => (
              <Link
                className="rounded-2xl px-3 py-3 text-sm font-medium text-ink hover:bg-ink/5"
                href={item.href}
                key={item.label}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              className="rounded-2xl px-3 py-3 text-sm font-medium text-ink hover:bg-ink/5"
              href="/auth"
              onClick={() => setIsOpen(false)}
            >
              Sign in
            </Link>
            <Link
              className="rounded-2xl px-3 py-3 text-sm font-medium text-ink hover:bg-ink/5"
              href="/cart"
              onClick={() => setIsOpen(false)}
            >
              Cart ({itemCount})
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
