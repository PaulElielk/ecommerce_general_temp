import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import type { HeroContent } from "@/types/store";

type HeroProps = {
  content: HeroContent;
};

export function Hero({ content }: HeroProps) {
  return (
    <section className="pb-8 pt-8 md:pb-10 md:pt-10">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="flex flex-col justify-center rounded-[32px] bg-surface p-8 shadow-[0_30px_80px_rgba(31,28,24,0.08)] md:p-12">
          <Badge className="w-fit">{content.eyebrow}</Badge>
          <h1 className="mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-ink md:text-6xl">
            {content.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-muted md:text-lg">
            {content.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link className={buttonStyles({ size: "lg" })} href={content.primaryCta.href}>
              {content.primaryCta.label}
            </Link>
            <Link className={buttonStyles({ size: "lg", variant: "secondary" })} href={content.secondaryCta.href}>
              {content.secondaryCta.label}
            </Link>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {content.stats.map((stat) => (
              <div className="rounded-[24px] border border-ink/6 bg-surface-strong p-4" key={stat.label}>
                <div className="text-sm font-semibold text-ink">{stat.value}</div>
                <div className="mt-1 text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[32px] border border-ink/6 bg-[linear-gradient(160deg,#efebe4_0%,#faf8f4_100%)] p-4 shadow-[0_30px_80px_rgba(31,28,24,0.08)] md:p-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] bg-surface-strong">
            <Image
              alt="General storefront campaign placeholder"
              className="object-cover"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              src={content.image}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
