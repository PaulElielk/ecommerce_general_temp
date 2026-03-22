"use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Section } from "@/components/ui/Section";
import type { NewsletterContent } from "@/types/store";

type NewsletterSignupProps = {
  content: NewsletterContent;
};

export function NewsletterSignup({ content }: NewsletterSignupProps) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Section
      className="pt-8"
      contentClassName="rounded-[32px] border border-ink/6 bg-surface p-6 shadow-[0_24px_60px_rgba(31,28,24,0.08)] md:p-10"
      description={content.description}
      id="newsletter"
      title={content.title}
    >
      <form
        className="grid gap-3 md:grid-cols-[1fr_auto]"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <Input placeholder={content.placeholder} type="email" />
        <Button fullWidth size="lg" type="submit">
          {submitted ? "You’re on the list" : "Join the newsletter"}
        </Button>
      </form>
      <p className="mt-4 text-sm text-muted">{content.disclaimer}</p>
    </Section>
  );
}
