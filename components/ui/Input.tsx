import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "h-12 w-full rounded-2xl border border-ink/10 bg-white px-4 text-sm text-ink outline-none transition placeholder:text-muted focus:border-ink/20 focus:ring-2 focus:ring-ink/10",
        className,
      )}
      {...props}
    />
  );
}
