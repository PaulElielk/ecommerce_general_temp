import Image from "next/image";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/Button";
import type { PromoContent } from "@/types/store";

type PromoBannerProps = {
  content: PromoContent;
};

export function PromoBanner({ content }: PromoBannerProps) {
  return (
    <section className="py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 overflow-hidden rounded-[36px] border border-ink/6 bg-[linear-gradient(140deg,#f4f1eb_0%,#e8e1d8_100%)] p-6 shadow-[0_30px_80px_rgba(31,28,24,0.08)] md:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{content.eyebrow}</p>
            <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              {content.title}
            </h2>
            <p className="max-w-xl text-base leading-8 text-muted">{content.description}</p>
            <Link className={buttonStyles({ size: "lg" })} href={content.cta.href}>
              {content.cta.label}
            </Link>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-white/60 bg-white/70">
            <Image
              alt={content.title}
              className="object-cover"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              src={content.image}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
