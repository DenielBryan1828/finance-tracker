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
import { Bank, BankInput } from "@/types/finance";

type BankModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (payload: BankInput | (Partial<BankInput> & { id: string })) => void;
  editingBank?: Bank | null;
};

type FormState = {
  bankName: string;
  creditLimit: number;
  dueDate: string;
  status: Bank["status"];
  color: string;
  icon: string;
};

const initialForm: FormState = {
  bankName: "",
  creditLimit: 0,
  dueDate: "",
  status: "open",
  color: "#10b981",
  icon: "credit-card"
};

export function BankModal({ open, onOpenChange, onSave, editingBank }: BankModalProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) {
      return;
    }

    if (editingBank) {
      setForm({
        bankName: editingBank.bankName,
        creditLimit: editingBank.creditLimit,
        dueDate: editingBank.dueDate ?? "",
        status: editingBank.status,
        color: editingBank.color ?? "#10b981",
        icon: editingBank.icon ?? "credit-card"
      });
      setErrors({});
      return;
    }

    setForm(initialForm);
    setErrors({});
  }, [editingBank, open]);

  const title = useMemo(() => (editingBank ? "Editar banco" : "Novo banco"), [editingBank]);

  const handleSubmit = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.bankName.trim()) nextErrors.bankName = "Informe o nome do banco";
    if (form.creditLimit <= 0) nextErrors.creditLimit = "Informe um limite valido";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const payload: BankInput = {
      bankName: form.bankName.trim(),
      creditLimit: form.creditLimit,
      dueDate: form.dueDate || new Date().toISOString().slice(0, 10),
      status: form.status,
      color: form.color,
      icon: form.icon
    };

    if (editingBank) {
      onSave({ id: editingBank.id, ...payload });
    } else {
      onSave(payload);
    }

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>Defina os dados base do banco para refletir limites, fatura e vencimento no dashboard.</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm text-slate-300">Nome</label>
            <Input value={form.bankName} onChange={(event) => setForm((current) => ({ ...current, bankName: event.target.value }))} />
            {errors.bankName ? <p className="text-xs text-rose-300">{errors.bankName}</p> : null}
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Limite</label>
            <Input
              type="number"
              min="0"
              step="0.01"
              value={form.creditLimit || ""}
              onChange={(event) => setForm((current) => ({ ...current, creditLimit: Number(event.target.value) }))}
            />
            {errors.creditLimit ? <p className="text-xs text-rose-300">{errors.creditLimit}</p> : null}
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Vencimento</label>
            <Input type="date" value={form.dueDate} onChange={(event) => setForm((current) => ({ ...current, dueDate: event.target.value }))} />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Status</label>
            <Select value={form.status} onChange={(event) => setForm((current) => ({ ...current, status: event.target.value as Bank["status"] }))}>
              <option value="open">Aberto</option>
              <option value="warning">Atencao</option>
              <option value="paid">Pago</option>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Icone</label>
            <Select value={form.icon} onChange={(event) => setForm((current) => ({ ...current, icon: event.target.value }))}>
              <option value="credit-card">Credit Card</option>
              <option value="landmark">Landmark</option>
              <option value="wallet-cards">Wallet Cards</option>
            </Select>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm text-slate-300">Cor</label>
            <div className="flex gap-3">
              <Input value={form.color} onChange={(event) => setForm((current) => ({ ...current, color: event.target.value }))} />
              <input
                type="color"
                value={form.color}
                onChange={(event) => setForm((current) => ({ ...current, color: event.target.value }))}
                className="h-11 w-16 rounded-2xl border border-white/10 bg-transparent"
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit}>{editingBank ? "Salvar banco" : "Criar banco"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
