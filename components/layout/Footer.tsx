import Link from "next/link";

import { brandName, footerColumns } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-ink/6 bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_repeat(3,1fr)] lg:px-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Template ready</p>
          <h2 className="max-w-sm text-2xl font-semibold tracking-tight text-ink">
            {brandName} keeps the storefront premium, flexible, and easy to re-skin.
          </h2>
          <p className="max-w-md text-sm leading-7 text-muted">
            Replace the palette, the imagery, and the catalog data to adapt this base for many retail clients without rebuilding the interface system.
          </p>
        </div>

        {footerColumns.map((column) => (
          <div className="space-y-4" key={column.title}>
            <h3 className="text-sm font-semibold text-ink">{column.title}</h3>
            <ul className="space-y-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link className="text-sm text-muted transition hover:text-ink" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
