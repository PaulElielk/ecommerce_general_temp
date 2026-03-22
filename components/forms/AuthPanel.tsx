"use client";

import Image from "next/image";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { authBenefits } from "@/data/site";
import { cn } from "@/lib/utils";

type Mode = "signin" | "signup";

export function AuthPanel() {
  const [mode, setMode] = useState<Mode>("signin");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <div className="order-2 rounded-[32px] border border-ink/6 bg-surface p-6 shadow-[0_24px_60px_rgba(31,28,24,0.08)] md:p-8 lg:order-1">
        <div className="inline-flex rounded-full bg-surface-strong p-1">
          <button
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition",
              mode === "signin" ? "bg-ink text-white" : "text-muted",
            )}
            onClick={() => {
              setMode("signin");
              setSubmitted(false);
            }}
            type="button"
          >
            Sign in
          </button>
          <button
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition",
              mode === "signup" ? "bg-ink text-white" : "text-muted",
            )}
            onClick={() => {
              setMode("signup");
              setSubmitted(false);
            }}
            type="button"
          >
            Sign up
          </button>
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            {mode === "signin" ? "Welcome back" : "Create an account"}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
            {mode === "signin"
              ? "Simple account access that matches the storefront."
              : "A reusable sign-up panel for future account flows."}
          </h1>
          <p className="mt-3 text-base leading-8 text-muted">
            This page is set up as a clean template block. Replace the copy and connect your real authentication provider later.
          </p>
        </div>

        <form
          className="mt-8 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          {mode === "signup" && <Input placeholder="Full name" type="text" />}
          <Input placeholder="Email address" type="email" />
          <Input placeholder="Password" type="password" />
          {mode === "signup" && <Input placeholder="Confirm password" type="password" />}
          <Button fullWidth size="lg" type="submit">
            {mode === "signin" ? "Sign in" : "Create account"}
          </Button>
          {submitted && (
            <p className="rounded-[18px] bg-surface-strong px-4 py-3 text-sm text-muted">
              Demo state only. Wire this panel to your auth system when you adapt the template.
            </p>
          )}
        </form>
      </div>

      <div className="order-1 overflow-hidden rounded-[36px] border border-ink/6 bg-[linear-gradient(140deg,#f4f1eb_0%,#e8e1d8_100%)] p-5 shadow-[0_24px_60px_rgba(31,28,24,0.08)] lg:order-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-white/70">
          <Image
            alt="Account placeholder illustration"
            className="object-cover"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            src="/images/placeholders/auth-ambient.svg"
          />
        </div>
        <div className="mt-6 rounded-[24px] bg-white/70 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Why keep this page neutral</p>
          <ul className="mt-4 space-y-3">
            {authBenefits.map((benefit) => (
              <li className="flex items-start gap-3 text-sm leading-7 text-ink" key={benefit}>
                <span className="mt-2 h-2 w-2 rounded-full bg-accent-strong" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
