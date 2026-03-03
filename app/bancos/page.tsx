"use client";

import { useMemo, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";

import { BankBillsCards } from "@/components/dashboard/bank-bills-cards";
import { BankModal } from "@/components/dashboard/bank-modal";
import { Topbar } from "@/components/layout/topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useFinanceData } from "@/hooks/use-finance-data";
import { banksRepository } from "@/lib/repositories";
import { Bank } from "@/types/finance";

export default function BancosPage() {
  const { banks, bankBills } = useFinanceData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBank, setEditingBank] = useState<Bank | null>(null);

  const banksWithMetrics = useMemo(
    () =>
      banks.map((bank) => {
        const bill = bankBills.find((item) => item.id === bank.id);
        return {
          ...bank,
          billAmount: bill?.billAmount ?? 0,
          availableLimit: bill?.availableLimit ?? bank.creditLimit
        };
      }),
    [bankBills, banks]
  );

  const handleCreate = () => {
    setEditingBank(null);
    setIsModalOpen(true);
  };

  const handleEdit = (bank: Bank) => {
    setEditingBank(bank);
    setIsModalOpen(true);
  };

  const handleSave = async (payload: Parameters<typeof banksRepository.upsert>[0]) => {
    await banksRepository.upsert(payload);
  };

  const handleDelete = async (id: string) => {
    await banksRepository.delete(id);
  };

  return (
    <>
      <Topbar title="Bancos" subtitle="Cadastre, ajuste e acompanhe seus bancos sem perder os indicadores do dashboard." />
      <main className="flex-1 space-y-6 px-4 py-6 sm:px-6">
        <Card className="surface-panel">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-3xl">Gestao de bancos</CardTitle>
              <p className="mt-1 text-sm text-slate-400">Edite limite, vencimento e visual de cada banco cadastrado.</p>
            </div>
            <Button onClick={handleCreate}>
              <Plus className="mr-2 size-4" />
              Novo banco
            </Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <Table>
                <TableHeader className="bg-white/5">
                  <TableRow>
                    <TableHead>Banco</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Vencimento</TableHead>
                    <TableHead className="text-right">Limite</TableHead>
                    <TableHead className="text-right">Fatura atual</TableHead>
                    <TableHead className="text-right">Disponivel</TableHead>
                    <TableHead className="text-right">Acoes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {banksWithMetrics.map((bank) => (
                    <TableRow key={bank.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <span
                            className="size-3 rounded-full"
                            style={{ backgroundColor: bank.color ?? "#10b981" }}
                          />
                          <span className="font-medium text-white">{bank.bankName}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={bank.status === "paid" ? "success" : bank.status === "warning" ? "danger" : "warning"}>
                          {bank.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(bank.dueDate).toLocaleDateString("pt-BR")}</TableCell>
                      <TableCell className="text-right">
                        {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(bank.creditLimit)}
                      </TableCell>
                      <TableCell className="text-right">
                        {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(bank.billAmount)}
                      </TableCell>
                      <TableCell className="text-right">
                        {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(bank.availableLimit)}
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-2">
                          <Button variant="secondary" size="icon" onClick={() => handleEdit(bank)}>
                            <Pencil className="size-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(bank.id)}>
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <BankBillsCards />
      </main>

      <BankModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onSave={handleSave}
        editingBank={editingBank}
      />
    </>
  );
}
