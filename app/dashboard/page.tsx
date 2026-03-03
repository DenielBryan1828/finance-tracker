import { BankBillsCards } from "@/components/dashboard/bank-bills-cards";
import { CalendarWidget } from "@/components/dashboard/calendar-widget";
import { CashflowChart } from "@/components/dashboard/cashflow-chart";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { TransactionsTable } from "@/components/dashboard/transactions-table";
import { Topbar } from "@/components/layout/topbar";

export default function DashboardPage() {
  return (
    <>
      <Topbar title="Ola, Deniel" subtitle="Visao geral das suas financas" />
      <main className="relative z-10 flex-1 space-y-6 px-4 py-6 sm:px-6">
        <SummaryCards />

        <section className="grid gap-6 xl:grid-cols-[1.55fr_1fr]">
          <TransactionsTable limit={5} />
          <CalendarWidget />
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
          <CashflowChart />
          <div className="surface-panel p-6">
            <h2 className="text-2xl font-semibold text-white">Insights rapidos</h2>
            <div className="mt-6 space-y-4">
              <div className="surface p-4">
                <p className="text-sm text-slate-400">Melhor mes de entradas</p>
                <p className="mt-2 text-2xl font-bold text-white">Marco</p>
                <p className="mt-1 text-sm text-emerald-300">Maior volume de receitas acumuladas</p>
              </div>
              <div className="surface p-4">
                <p className="text-sm text-slate-400">Maior categoria de gasto</p>
                <p className="mt-2 text-2xl font-bold text-white">Moradia</p>
                <p className="mt-1 text-sm text-rose-300">Pressiona mais o caixa mensal</p>
              </div>
              <div className="surface p-4">
                <p className="text-sm text-slate-400">Reserva sugerida</p>
                <p className="mt-2 text-2xl font-bold text-white">20% do salario</p>
                <p className="mt-1 text-sm text-cyan-300">Base inicial para planejamento</p>
              </div>
            </div>
          </div>
        </section>

        <BankBillsCards />
      </main>
    </>
  );
}
