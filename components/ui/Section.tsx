import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  contentClassName?: string;
  children: ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  action,
  className,
  contentClassName,
  children,
}: SectionProps) {
  return (
    <section className={cn("py-16 md:py-24", className)} id={id}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {(eyebrow || title || description || action) && (
          <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              {eyebrow && (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  {eyebrow}
                </p>
              )}
              {title && (
                <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                  {title}
                </h2>
              )}
              {description && <p className="text-base leading-7 text-muted">{description}</p>}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>
        )}
        <div className={contentClassName}>{children}</div>
      </div>
    </section>
  );
}
