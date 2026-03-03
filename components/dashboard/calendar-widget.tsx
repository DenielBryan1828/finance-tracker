"use client";

import { useMemo } from "react";
import { ptBR } from "date-fns/locale";
import { CalendarDays } from "lucide-react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useFinanceData } from "@/hooks/use-finance-data";

export function CalendarWidget() {
  const { selectedDate, selectedMonth, setSelectedDate } = useFinanceData();

  const caption = useMemo(
    () =>
      selectedDate?.toLocaleDateString("pt-BR", {
        month: "long",
        year: "numeric"
      }) ?? "Selecione uma data",
    [selectedDate]
  );

  return (
    <Card className="surface-panel h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-2xl">Calendario</CardTitle>
          <p className="mt-1 text-sm capitalize text-slate-400">{caption}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
          <CalendarDays className="size-5 text-slate-200" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-slate-500">
            Mes selecionado
          </label>
          <Input
            type="month"
            value={selectedMonth}
            onChange={(event) => setSelectedDate(new Date(`${event.target.value}-01T12:00:00`))}
          />
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-3">
          <DayPicker
            animate
            locale={ptBR}
            mode="single"
            selected={selectedDate ?? undefined}
            onSelect={(date) => setSelectedDate(date ?? null)}
            month={selectedDate ?? undefined}
            classNames={{
              months: "flex justify-center",
              month: "space-y-4",
              caption: "flex justify-center pt-1 relative items-center text-white",
              caption_label: "text-sm font-semibold capitalize",
              nav: "space-x-1 flex items-center",
              nav_button: "h-8 w-8 bg-white/5 rounded-xl inline-flex items-center justify-center text-slate-200 hover:bg-white/10",
              table: "w-full border-collapse",
              head_row: "flex",
              head_cell: "text-slate-500 rounded-md w-10 font-medium text-[0.8rem]",
              row: "flex w-full mt-2",
              cell: "h-10 w-10 text-center text-sm p-0 relative [&:has([aria-selected])]:bg-emerald-500/15 rounded-xl",
              day: "h-10 w-10 rounded-xl text-slate-100 hover:bg-white/10",
              day_selected: "bg-emerald-400 text-slate-950 hover:bg-emerald-300 focus:bg-emerald-300",
              day_today: "border border-emerald-400/40",
              day_outside: "text-slate-600"
            }}
          />
        </div>
      </CardContent>
    </Card>
  );
}
