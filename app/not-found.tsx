import Link from "next/link";

import { buttonStyles } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="max-w-xl rounded-[32px] border border-ink/6 bg-surface p-10 text-center shadow-[0_24px_60px_rgba(31,28,24,0.08)]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Page not found</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink">
          This route isn’t part of the storefront template.
        </h1>
        <p className="mt-4 text-base leading-8 text-muted">
          Head back to the homepage or jump into the shop to keep exploring the reusable commerce flow.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link className={buttonStyles({ size: "lg" })} href="/">
            Return home
          </Link>
          <Link className={buttonStyles({ size: "lg", variant: "secondary" })} href="/shop">
            Open the shop
          </Link>
        </div>
      </div>
    </main>
  );
}
