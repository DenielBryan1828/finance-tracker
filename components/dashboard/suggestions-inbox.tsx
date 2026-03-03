"use client";

import { Lightbulb, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useFinanceData } from "@/hooks/use-finance-data";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

export function SuggestionsInbox() {
  const { suggestions, confirmSuggestion, discardSuggestion } = useFinanceData();
  const pendingSuggestions = suggestions.filter((suggestion) => suggestion.status === "pending");

  return (
    <Card className="surface-panel">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-3xl">Sugestoes</CardTitle>
          <p className="mt-1 text-sm text-slate-400">Entradas sugeridas para confirmacao manual antes de virar transacao.</p>
        </div>
        <Badge variant="info">{pendingSuggestions.length} pendentes</Badge>
      </CardHeader>
      <CardContent>
        {pendingSuggestions.length === 0 ? (
          <div className="surface flex items-center gap-3 rounded-2xl p-4 text-sm text-slate-400">
            <Lightbulb className="size-4 text-emerald-300" />
            Nenhuma sugestao pendente no momento.
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow>
                  <TableHead>Data</TableHead>
                  <TableHead>Descricao</TableHead>
                  <TableHead>Banco</TableHead>
                  <TableHead className="text-right">Valor</TableHead>
                  <TableHead className="text-right">Acoes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingSuggestions.map((suggestion) => (
                  <TableRow key={suggestion.id}>
                    <TableCell className="text-slate-400">
                      {new Date(suggestion.date).toLocaleDateString("pt-BR")}
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <p className="font-medium text-white">{suggestion.description}</p>
                        {suggestion.rawText ? <p className="text-xs text-slate-500">{suggestion.rawText}</p> : null}
                      </div>
                    </TableCell>
                    <TableCell>{suggestion.bank ?? "Nao informado"}</TableCell>
                    <TableCell className={`text-right font-semibold ${suggestion.amount >= 0 ? "text-emerald-300" : "text-rose-300"}`}>
                      {formatCurrency(Math.abs(suggestion.amount))}
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-2">
                        <Button size="icon" variant="secondary" onClick={() => confirmSuggestion(suggestion.id)}>
                          <Lightbulb className="size-4" />
                        </Button>
                        <Button size="icon" variant="ghost" onClick={() => discardSuggestion(suggestion.id)}>
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
