"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { BarChart3, ChevronRight, CreditCard, Goal, LayoutDashboard, Wallet } from "lucide-react";

import { cn } from "@/lib/utils";

const links: Array<{ href: Route; label: string; icon: typeof LayoutDashboard }> = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/lancamentos", label: "Lancamentos", icon: Wallet },
  { href: "/bancos", label: "Bancos", icon: CreditCard },
  { href: "/metas", label: "Metas", icon: Goal }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-slate-950/70 p-6 backdrop-blur-xl lg:flex lg:flex-col">
      <div className="mb-10 flex items-center gap-3">
        <div className="rounded-2xl bg-emerald-400/15 p-3 text-emerald-300 shadow-lg shadow-emerald-500/10">
          <BarChart3 className="size-6" />
        </div>
        <div>
          <p className="text-xl font-bold text-white">Finance Tracker</p>
          <p className="text-sm text-slate-400">Personal finance cockpit</p>
        </div>
      </div>

      <nav className="space-y-2">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all",
                active
                  ? "bg-white/10 text-white shadow-lg shadow-black/10"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className="size-5" />
              <span className="flex-1">{label}</span>
              <ChevronRight className={cn("size-4 opacity-0 transition-opacity group-hover:opacity-100", active && "opacity-100")} />
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto surface-panel surface-glow p-4">
        <p className="text-sm font-medium text-white">App shell ready</p>
        <p className="mt-1 text-sm text-slate-400">Keep the UI stable and plug APIs later without redesign.</p>
      </div>
    </aside>
  );
}
