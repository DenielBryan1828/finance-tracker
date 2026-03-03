import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-white/10 bg-white/5 text-slate-200",
        success: "border-emerald-400/20 bg-emerald-500/15 text-emerald-300",
        danger: "border-rose-400/20 bg-rose-500/15 text-rose-300",
        warning: "border-amber-400/20 bg-amber-500/15 text-amber-300",
        info: "border-sky-400/20 bg-sky-500/15 text-sky-300"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

type BadgeProps = React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
