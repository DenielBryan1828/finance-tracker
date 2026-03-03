"use client";

import * as React from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(({ className, ...props }, ref) => {
  return (
    <label className="inline-flex cursor-pointer items-center">
      <input ref={ref} type="checkbox" className="peer sr-only" {...props} />
      <span
        className={cn(
          "inline-flex size-4 items-center justify-center rounded border border-white/20 bg-slate-950/50 text-transparent transition-colors peer-checked:border-emerald-400 peer-checked:bg-emerald-400 peer-checked:text-slate-950",
          className
        )}
      >
        <Check className="size-3" />
      </span>
    </label>
  );
});

Checkbox.displayName = "Checkbox";
