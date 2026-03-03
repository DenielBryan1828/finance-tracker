"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useFinanceData } from "@/hooks/use-finance-data";
import { TransactionInput, TransactionType } from "@/types/finance";

type FormState = TransactionInput;

const initialForm = (): FormState => ({
  date: new Date().toISOString().slice(0, 10),
  description: "",
  category: "",
  type: "expense",
  amount: 0,
  bank: "",
  bankId: "",
  source: "manual",
  importBatchId: null
});

export function TransactionModal() {
  const {
    allTransactions,
    banks,
    closeTransactionModal,
    addTransaction,
    updateTransaction,
    isTransactionModalOpen,
    editingTransactionId,
    selectedDate,
    transactionDraft
  } = useFinanceData();

  const editingTransaction = allTransactions.find((transaction) => transaction.id === editingTransactionId);
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isTransactionModalOpen) {
      return;
    }

    if (editingTransaction) {
      setForm({
        date: editingTransaction.date,
        description: editingTransaction.description,
        category: editingTransaction.category,
        type: editingTransaction.type,
        amount: editingTransaction.amount,
        bank: editingTransaction.bank,
        bankId: editingTransaction.bankId,
        externalId: editingTransaction.externalId,
        importBatchId: editingTransaction.importBatchId ?? null,
        source: editingTransaction.source ?? "manual"
      });
      setErrors({});
      return;
    }

    if (transactionDraft) {
      setForm(transactionDraft);
      setErrors({});
      return;
    }

    const defaultDate = selectedDate ? selectedDate.toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);
    const defaultBank = banks[0];
    setForm({
      date: defaultDate,
      description: "",
      category: "",
      type: "expense",
      amount: 0,
      bank: defaultBank?.bankName ?? "",
      bankId: defaultBank?.id ?? "",
      source: "manual",
      importBatchId: null
    });
    setErrors({});
  }, [banks, editingTransaction, isTransactionModalOpen, selectedDate, transactionDraft]);

  const modalTitle = useMemo(() => {
    if (editingTransaction) {
      return "Editar lancamento";
    }

    if (form.source === "notification") {
      return "Confirmar sugestao";
    }

    return "Novo lancamento";
  }, [editingTransaction, form.source]);

  const setType = (value: string) => {
    setForm((current) => ({ ...current, type: value as TransactionType }));
  };

  const setBank = (bankId: string) => {
    const selectedBank = banks.find((bank) => bank.id === bankId);
    setForm((current) => ({
      ...current,
      bankId,
      bank: selectedBank?.bankName ?? current.bank
    }));
  };

  const handleSubmit = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.date) nextErrors.date = "Informe a data";
    if (!form.description.trim()) nextErrors.description = "Informe a descricao";
    if (!form.category.trim()) nextErrors.category = "Informe a categoria";
    if (!form.bankId) nextErrors.bankId = "Selecione um banco";
    if (form.amount <= 0) nextErrors.amount = "O valor deve ser maior que zero";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (editingTransaction) {
      updateTransaction(editingTransaction.id, form);
      return;
    }

    addTransaction(form);
  };

  return (
    <Dialog open={isTransactionModalOpen} onOpenChange={(open) => (!open ? closeTransactionModal() : undefined)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{modalTitle}</DialogTitle>
          <DialogDescription>Preencha os dados e atualize o fluxo financeiro.</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm text-slate-300">Data</label>
            <Input type="date" value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} />
            {errors.date ? <p className="text-xs text-rose-300">{errors.date}</p> : null}
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Tipo</label>
            <Select value={form.type} onChange={(event) => setType(event.target.value)}>
              <option value="expense">Saida</option>
              <option value="income">Entrada</option>
            </Select>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm text-slate-300">Descricao</label>
            <Input value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} />
            {errors.description ? <p className="text-xs text-rose-300">{errors.description}</p> : null}
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Categoria</label>
            <Input value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} />
            {errors.category ? <p className="text-xs text-rose-300">{errors.category}</p> : null}
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Valor</label>
            <Input
              type="number"
              min="0"
              step="0.01"
              value={form.amount || ""}
              onChange={(event) => setForm((current) => ({ ...current, amount: Number(event.target.value) }))}
            />
            {errors.amount ? <p className="text-xs text-rose-300">{errors.amount}</p> : null}
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm text-slate-300">Banco</label>
            <Select value={form.bankId} onChange={(event) => setBank(event.target.value)}>
              <option value="">Selecione</option>
              {banks.map((bank) => (
                <option key={bank.id} value={bank.id}>
                  {bank.bankName}
                </option>
              ))}
            </Select>
            {errors.bankId ? <p className="text-xs text-rose-300">{errors.bankId}</p> : null}
          </div>
        </div>

        <DialogFooter>
          <Button variant="secondary" onClick={closeTransactionModal}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit}>{editingTransaction ? "Salvar alteracoes" : "Salvar lancamento"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
