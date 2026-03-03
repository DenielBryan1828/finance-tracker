"use client";

import { CreditCard, Landmark, WalletCards } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useFinanceData } from "@/hooks/use-finance-data";

const iconByBank = {
  Nubank: CreditCard,
  Itau: Landmark,
  Santander: WalletCards,
  "Mercado Pago": CreditCard
};

const statusVariant = {
  paid: "success",
  open: "warning",
  warning: "danger"
} as const;

const statusText = {
  paid: "Pago",
  open: "Vence em breve",
  warning: "Vence em 5 dias"
} as const;

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

export function BankBillsCards() {
  const { bankBills } = useFinanceData();

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold text-white">Faturas dos Bancos</h2>
        <p className="mt-1 text-sm text-slate-400">Acompanhe fatura, vencimento e limite disponivel.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {bankBills.map((bill) => {
          const Icon = iconByBank[bill.bankName as keyof typeof iconByBank] ?? CreditCard;
          const dueDateLabel = bill.dueDate ? new Date(bill.dueDate).toLocaleDateString("pt-BR") : "Sem vencimento";

          return (
            <Card key={bill.id} className="surface-panel surface-glow overflow-hidden">
              <CardContent className="p-6">
                <div className="mb-8 flex items-start justify-between">
                  <div
                    className="rounded-2xl border border-white/10 bg-white/5 p-3"
                    style={bill.color ? { boxShadow: `0 0 0 1px ${bill.color}40 inset` } : undefined}
                  >
                    <Icon className="size-5 text-white" />
                  </div>
                  <Badge variant={statusVariant[bill.status]}>{statusText[bill.status]}</Badge>
                </div>

                <div className="space-y-1">
                  <p className="text-xl font-semibold text-white">{bill.bankName}</p>
                  <p className="text-sm text-slate-400">Vencimento {dueDateLabel}</p>
                </div>

                <div className="mt-8 space-y-4">
                  <div>
                    <p className="text-sm text-slate-400">Fatura atual</p>
                    <p className="mt-2 text-4xl font-bold text-white">{formatCurrency(bill.billAmount)}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm text-slate-400">
                      <span>Limite disponivel</span>
                      <span>{formatCurrency(bill.availableLimit)}</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                        style={{ width: `${Math.min((bill.spentAmount / bill.creditLimit) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
