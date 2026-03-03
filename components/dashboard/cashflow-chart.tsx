"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFinanceData } from "@/hooks/use-finance-data";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0
  }).format(value);

export function CashflowChart() {
  const { monthlyCashflow } = useFinanceData();

  return (
    <Card className="surface-panel h-full">
      <CardHeader>
        <CardTitle className="text-2xl">Fluxo de caixa</CardTitle>
        <p className="text-sm text-slate-400">Entradas e saidas por mes</p>
      </CardHeader>
      <CardContent className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlyCashflow}>
            <CartesianGrid vertical={false} stroke="rgba(148, 163, 184, 0.15)" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#94a3b8" }} />
            <YAxis tickFormatter={(value) => `${value / 1000}k`} tickLine={false} axisLine={false} tick={{ fill: "#94a3b8" }} />
            <Tooltip
              cursor={{ fill: "rgba(255,255,255,0.04)" }}
              contentStyle={{
                background: "#020617",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 16,
                color: "#fff"
              }}
              formatter={(value: number) => formatCurrency(value)}
            />
            <Bar dataKey="income" name="Entradas" fill="#1dd1a1" radius={[10, 10, 0, 0]} />
            <Bar dataKey="expense" name="Saidas" fill="#fb7185" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
