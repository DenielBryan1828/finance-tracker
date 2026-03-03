"use client";

import { Bell, Plus, Search } from "lucide-react";

import { TransactionModal } from "@/components/dashboard/transaction-modal";
import { Button } from "@/components/ui/button";
import { useFinanceData } from "@/hooks/use-finance-data";

type TopbarProps = {
  title: string;
  subtitle: string;
};

export function Topbar({ title, subtitle }: TopbarProps) {
  const { openTransactionModal } = useFinanceData();

  return (
    <>
      <header className="relative z-10 flex flex-col gap-4 border-b border-white/10 bg-slate-950/30 px-4 py-4 backdrop-blur-xl sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="font-[var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white lg:text-4xl">
            {title}
          </h1>
          <p className="mt-1 text-sm text-slate-400 lg:text-base">{subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-slate-400 md:flex">
            <Search className="size-4" />
            <span className="text-sm">Buscar</span>
          </div>
          <Button className="min-w-[176px] justify-center" onClick={() => openTransactionModal()}>
            <Plus className="size-4" />
            Novo lancamento
          </Button>
          <Button variant="secondary" size="icon" aria-label="Notifications">
            <Bell className="size-4" />
          </Button>
        </div>
      </header>
      <TransactionModal />
    </>
  );
}
