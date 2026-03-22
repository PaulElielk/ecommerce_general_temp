import Link from "next/link";

import { buttonStyles } from "@/components/ui/Button";
import { brandName } from "@/data/site";

export function FocusedHeader() {
  return (
    <header className="border-b border-ink/6 bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link className="text-base font-semibold uppercase tracking-[0.14em] text-ink" href="/">
          {brandName}
        </Link>
        <div className="flex items-center gap-3">
          <Link className={buttonStyles({ variant: "ghost", size: "sm" })} href="/shop">
            Continue shopping
          </Link>
          <Link className={buttonStyles({ variant: "secondary", size: "sm" })} href="/cart">
            Cart
          </Link>
        </div>
      </div>
    </header>
  );
}
