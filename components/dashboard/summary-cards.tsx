"use client";

import { ArrowDownRight, ArrowUpRight, CreditCard, Landmark, Wallet } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFinanceData } from "@/hooks/use-finance-data";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

export function SummaryCards() {
  const { summaryMetrics } = useFinanceData();

  const cards = [
    {
      title: "Salario mensal",
      value: summaryMetrics.salary,
      description: "/ mes",
      icon: Landmark,
      accent: "from-emerald-500/35 via-emerald-500/10 to-transparent"
    },
    {
      title: "Saldo atual",
      value: summaryMetrics.balance,
      description: "saldo consolidado",
      icon: Wallet,
      accent: "from-cyan-500/35 via-cyan-500/10 to-transparent"
    },
    {
      title: "Entradas",
      value: summaryMetrics.monthlyIncome,
      description: "mes selecionado",
      icon: ArrowUpRight,
      accent: "from-blue-500/35 via-blue-500/10 to-transparent"
    },
    {
      title: "Saidas",
      value: summaryMetrics.monthlyExpense,
      description: "mes selecionado",
      icon: ArrowDownRight,
      accent: "from-rose-500/35 via-rose-500/10 to-transparent"
    },
    {
      title: "Total de faturas",
      value: summaryMetrics.totalBills,
      description: "mes selecionado",
      icon: CreditCard,
      accent: "from-violet-500/35 via-violet-500/10 to-transparent"
    }
  ];

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <Card key={card.title} className="surface-panel surface-glow relative overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-br ${card.accent}`} />
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            <CardHeader className="relative flex flex-row items-start justify-between space-y-0 pb-3">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-400">{card.title}</p>
                <CardTitle className="mt-5 text-4xl font-bold tracking-tight xl:text-[2.35rem]">
                  {formatCurrency(card.value)}
                </CardTitle>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3 shadow-lg shadow-black/10">
                <Icon className="size-5 text-white" />
              </div>
            </CardHeader>
            <CardContent className="relative">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-slate-400">{card.description}</p>
                <div className="h-1.5 w-24 rounded-full bg-white/10">
                  <div className="h-1.5 rounded-full bg-gradient-to-r from-white/40 to-transparent" style={{ width: "72%" }} />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </section>
  );
}
