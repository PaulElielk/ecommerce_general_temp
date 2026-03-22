import Image from "next/image";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";
import type { ValueBlock } from "@/types/store";

type ValueSplitProps = {
  block: ValueBlock;
};

export function ValueSplit({ block }: ValueSplitProps) {
  return (
    <Section className="py-8 md:py-10">
      <div
        className={cn(
          "grid gap-8 overflow-hidden rounded-[32px] border border-ink/6 bg-surface p-6 shadow-[0_28px_70px_rgba(31,28,24,0.08)] md:p-10 lg:grid-cols-2 lg:items-center",
          block.alignment === "right" && "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1",
        )}
      >
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{block.eyebrow}</p>
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            {block.title}
          </h2>
          <p className="max-w-xl text-base leading-8 text-muted">{block.description}</p>
          <ul className="space-y-3 pt-2">
            {block.bullets.map((bullet) => (
              <li className="flex items-start gap-3 text-sm leading-7 text-ink" key={bullet}>
                <span className="mt-2 h-2 w-2 rounded-full bg-accent-strong" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <Link className={buttonStyles({ variant: "secondary" })} href={block.cta.href}>
            {block.cta.label}
          </Link>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-surface-strong">
          <Image
            alt={block.title}
            className="object-cover"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            src={block.image}
          />
        </div>
      </div>
    </Section>
  );
}
