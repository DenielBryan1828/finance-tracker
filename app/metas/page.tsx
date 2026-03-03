import { CircleDollarSign, PiggyBank, Target } from "lucide-react";

import { Topbar } from "@/components/layout/topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const goals = [
  { title: "Reserva de emergencia", amount: "R$ 8.000,00", progress: "65%", icon: PiggyBank },
  { title: "Quitar cartao", amount: "R$ 2.500,00", progress: "42%", icon: CircleDollarSign },
  { title: "Viagem", amount: "R$ 5.000,00", progress: "18%", icon: Target }
];

export default function MetasPage() {
  return (
    <>
      <Topbar title="Metas" subtitle="Acompanhe objetivos financeiros e prioridades." />
      <main className="flex-1 px-4 py-6 sm:px-6">
        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {goals.map((goal) => {
            const Icon = goal.icon;

            return (
              <Card key={goal.title}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>{goal.title}</CardTitle>
                    <p className="mt-1 text-sm text-slate-400">Meta acumulada</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                    <Icon className="size-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-white">{goal.amount}</p>
                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between text-sm text-slate-400">
                      <span>Progresso</span>
                      <span>{goal.progress}</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                        style={{ width: goal.progress }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </section>
      </main>
    </>
  );
}
