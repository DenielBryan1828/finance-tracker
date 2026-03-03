"use client";

import { useMemo, useState } from "react";

import { OfxImportCard } from "@/components/dashboard/ofx-import-card";
import { SuggestionsInbox } from "@/components/dashboard/suggestions-inbox";
import { TransactionsTable } from "@/components/dashboard/transactions-table";
import { Topbar } from "@/components/layout/topbar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useFinanceData } from "@/hooks/use-finance-data";
import { TransactionFilter } from "@/types/finance";

const filterOptions: Array<{ value: TransactionFilter; label: string; variant: "default" | "success" | "danger" }> = [
  { value: "all", label: "Todos", variant: "default" },
  { value: "income", label: "Entradas", variant: "success" },
  { value: "expense", label: "Saidas", variant: "danger" }
];

export default function LancamentosPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("lancamentos");
  const {
    allTransactions,
    selectedMonth,
    selectedTypeFilter,
    setSelectedMonth,
    setSelectedTypeFilter,
    transactions,
    suggestions
  } = useFinanceData();

  const monthLabel = useMemo(
    () =>
      new Date(`${selectedMonth}-01T12:00:00`).toLocaleDateString("pt-BR", {
        month: "long",
        year: "numeric"
      }),
    [selectedMonth]
  );

  const monthOptions = useMemo(
    () =>
      [...new Set(allTransactions.map((transaction) => transaction.date.slice(0, 7)))]
        .sort((left, right) => right.localeCompare(left))
        .map((month) => ({
          value: month,
          label: new Date(`${month}-01T12:00:00`).toLocaleDateString("pt-BR", {
            month: "long",
            year: "numeric"
          })
        })),
    [allTransactions]
  );

  const visibleTransactions = useMemo(
    () =>
      transactions.filter((transaction) =>
        transaction.description.toLowerCase().includes(searchQuery.trim().toLowerCase())
      ),
    [searchQuery, transactions]
  );

  const pendingSuggestions = suggestions.filter((suggestion) => suggestion.status === "pending");

  return (
    <>
      <Topbar title="Lancamentos" subtitle="Acompanhe, filtre e aprove os movimentos antes de consolidar o fluxo." />
      <main className="flex-1 space-y-6 px-4 py-6 sm:px-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="lancamentos">Lancamentos</TabsTrigger>
            <TabsTrigger value="sugestoes">Sugestoes</TabsTrigger>
          </TabsList>

          <TabsContent value="lancamentos" className="space-y-6">
            <div className="grid gap-4 lg:grid-cols-[180px_180px_minmax(0,1fr)]">
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-slate-500">Mes</label>
                <Select value={selectedMonth} onChange={(event) => setSelectedMonth(event.target.value)}>
                  {monthOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-slate-500">Tipo</label>
                <Select
                  value={selectedTypeFilter}
                  onChange={(event) => setSelectedTypeFilter(event.target.value as TransactionFilter)}
                >
                  {filterOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-slate-500">Buscar</label>
                <Input
                  placeholder="Buscar por descricao"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {filterOptions.map((filter) => (
                <button key={filter.value} onClick={() => setSelectedTypeFilter(filter.value)} type="button">
                  <Badge variant={selectedTypeFilter === filter.value ? filter.variant : "default"}>{filter.label}</Badge>
                </button>
              ))}
              <Badge variant="info" className="capitalize">
                {monthLabel}
              </Badge>
            </div>

            <OfxImportCard />
            <TransactionsTable items={visibleTransactions} />

            <Card>
              <CardHeader>
                <CardTitle>Resumo do filtro</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-400">
                Exibindo {visibleTransactions.length} lancamentos para o mes selecionado, com filtro atual em{" "}
                <span className="font-medium text-white">{selectedTypeFilter}</span>
                {searchQuery.trim() ? (
                  <>
                    {" "}
                    e busca por <span className="font-medium text-white">{searchQuery.trim()}</span>.
                  </>
                ) : (
                  "."
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sugestoes" className="space-y-6">
            <div className="flex items-center gap-3">
              <Badge variant="info">{pendingSuggestions.length} pendentes</Badge>
              <p className="text-sm text-slate-400">Confirme e ajuste as sugestoes antes de transformalas em transacoes reais.</p>
            </div>
            <SuggestionsInbox />
          </TabsContent>
        </Tabs>
      </main>
    </>
  );
}
