"use client";

import { ArrowDownRight, ArrowUpRight, Pencil, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFinanceData } from "@/hooks/use-finance-data";
import { Transaction } from "@/types/finance";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

type TransactionsTableProps = {
  limit?: number;
  items?: Transaction[];
};

export function TransactionsTable({ limit, items }: TransactionsTableProps) {
  const { transactions, deleteTransaction, openTransactionModal } = useFinanceData();
  const sourceTransactions = items ?? transactions;
  const visibleTransactions = typeof limit === "number" ? sourceTransactions.slice(0, limit) : sourceTransactions;

  return (
    <Card className="surface-panel h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-3xl">Lancamentos</CardTitle>
          <p className="mt-1 text-sm text-slate-400">Ultimos lancamentos do periodo selecionado</p>
        </div>
        <Badge variant="default">{visibleTransactions.length} itens</Badge>
      </CardHeader>
      <CardContent>
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <div className="grid grid-cols-[110px_1.5fr_1fr_150px_108px] gap-4 border-b border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-400">
            <span>Data</span>
            <span>Descricao</span>
            <span>Categoria</span>
            <span className="text-right">Valor</span>
            <span className="text-right">Acoes</span>
          </div>
          <div className="divide-y divide-white/5">
            {visibleTransactions.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-slate-400">
                Nenhum lancamento encontrado para os filtros selecionados.
              </div>
            ) : (
              visibleTransactions.map((transaction) => {
              const income = transaction.type === "income";

              return (
                <div
                  key={transaction.id}
                  className="grid grid-cols-[110px_1.5fr_1fr_150px_108px] items-center gap-4 px-4 py-4 text-sm"
                >
                  <span className="text-slate-400">{new Date(transaction.date).toLocaleDateString("pt-BR")}</span>
                  <div>
                    <p className="font-medium text-white">{transaction.description}</p>
                    <p className="mt-1 text-xs text-slate-500">{transaction.bank}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={income ? "success" : "warning"}>{income ? "Entrada" : "Saida"}</Badge>
                    <Badge variant="info">{transaction.category}</Badge>
                  </div>
                  <div
                    className={`flex items-center justify-end gap-2 font-semibold ${
                      income ? "text-emerald-300" : "text-rose-300"
                    }`}
                  >
                    {income ? <ArrowUpRight className="size-4" /> : <ArrowDownRight className="size-4" />}
                    <span>
                      {income ? "+" : "-"} {formatCurrency(transaction.amount)}
                    </span>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => openTransactionModal(transaction.id)}>
                      <Pencil className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => deleteTransaction(transaction.id)}>
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
              );
              })
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
