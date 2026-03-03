"use client";

import { ChangeEvent, useMemo, useRef, useState } from "react";
import { FileUp, RotateCcw, XCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useFinanceData } from "@/hooks/use-finance-data";
import { parseOfxTransactions } from "@/lib/ofx-parser";
import { getTransactionExternalKey, resolveTransactionCategory } from "@/lib/transaction-utils";
import { OfxImportCandidate, TransactionInput } from "@/types/finance";

type PreviewRow = {
  candidate: OfxImportCandidate;
  selected: boolean;
  duplicated: boolean;
  category: string;
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

export function OfxImportCard() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedBankId, setSelectedBankId] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  const [previewRows, setPreviewRows] = useState<PreviewRow[]>([]);
  const {
    allTransactions,
    banks,
    rules,
    importTransactions,
    undoLastImport,
    lastImportBatchId,
    lastImportSummary
  } = useFinanceData();

  const selectedBank = useMemo(
    () => banks.find((bank) => bank.id === selectedBankId) ?? null,
    [banks, selectedBankId]
  );

  const duplicateKeys = useMemo(
    () => new Set(allTransactions.map((transaction) => getTransactionExternalKey(transaction))),
    [allTransactions]
  );

  const previewSummary = useMemo(() => {
    const selectedRows = previewRows.filter((row) => row.selected);
    const duplicatedRows = previewRows.filter((row) => row.duplicated);
    const selectedIncome = selectedRows
      .filter((row) => row.candidate.type === "income")
      .reduce((total, row) => total + row.candidate.amount, 0);
    const selectedExpense = selectedRows
      .filter((row) => row.candidate.type === "expense")
      .reduce((total, row) => total + row.candidate.amount, 0);

    return {
      selectedCount: selectedRows.length,
      duplicateCount: duplicatedRows.length,
      selectedIncome,
      selectedExpense
    };
  }, [previewRows]);

  const clearPreview = () => {
    setPreviewRows([]);
    setFeedback(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const buildPreviewRows = (items: OfxImportCandidate[], bankId: string) => {
    const nextBank = banks.find((bank) => bank.id === bankId);
    if (!nextBank) {
      return [];
    }

    return items.map((candidate) => {
      const baseTransaction: TransactionInput = {
        date: candidate.date,
        description: candidate.description,
        type: candidate.type,
        category: "Importado",
        amount: candidate.amount,
        bank: nextBank.bankName,
        bankId: nextBank.id,
        externalId: candidate.externalId,
        importBatchId: null
      };
      const duplicated = duplicateKeys.has(candidate.externalId);

      return {
        candidate,
        duplicated,
        selected: !duplicated,
        category: resolveTransactionCategory(baseTransaction, rules)
      };
    });
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    if (!selectedBankId) {
      setFeedback("Selecione um banco antes de carregar o OFX.");
      event.target.value = "";
      return;
    }

    setIsImporting(true);
    setFeedback(null);

    try {
      const content = await file.text();
      const parsedTransactions = parseOfxTransactions(content);
      const nextPreviewRows = buildPreviewRows(parsedTransactions, selectedBankId);

      setPreviewRows(nextPreviewRows);
      setFeedback(`Preview carregado com ${nextPreviewRows.length} lancamentos do arquivo ${file.name}.`);
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Nao foi possivel ler o arquivo OFX.");
      setPreviewRows([]);
    } finally {
      setIsImporting(false);
      event.target.value = "";
    }
  };

  const toggleRow = (externalId: string) => {
    setPreviewRows((current) =>
      current.map((row) =>
        row.candidate.externalId === externalId ? { ...row, selected: !row.selected } : row
      )
    );
  };

  const handleBankChange = (bankId: string) => {
    setSelectedBankId(bankId);
    if (previewRows.length > 0) {
      setPreviewRows([]);
      setFeedback("Banco alterado. O preview anterior foi limpo para evitar inconsistencias.");
    }
  };

  const handleImportSelected = () => {
    if (!selectedBankId || !selectedBank) {
      setFeedback("Selecione um banco antes de importar.");
      return;
    }

    const selectedRows = previewRows.filter((row) => row.selected);
    if (selectedRows.length === 0) {
      setFeedback("Selecione pelo menos um lancamento para importar.");
      return;
    }

    const selectedDuplicates = selectedRows.filter((row) => row.duplicated);
    if (selectedDuplicates.length > 0) {
      const message = `Existem ${selectedDuplicates.length} duplicados selecionados. Desmarque-os antes de importar.`;
      setFeedback(message);
      window.alert(message);
      return;
    }

    const result = importTransactions(
      selectedRows.map((row) => row.candidate),
      selectedBankId
    );

    setFeedback(
      `Importacao concluida em ${selectedBank.bankName}: ${result.imported} importados, ${result.ignored} ignorados.`
    );
    setPreviewRows([]);
  };

  return (
    <Card className="surface-panel">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle className="text-2xl">Importar OFX</CardTitle>
          <p className="mt-1 text-sm text-slate-400">Carregue um extrato, revise o preview e importe so o que fizer sentido.</p>
        </div>
        <Badge variant="info">OFX</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)_auto]">
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-slate-500">Banco</label>
            <Select value={selectedBankId} onChange={(event) => handleBankChange(event.target.value)}>
              <option value="">Selecione</option>
              {banks.map((bank) => (
                <option key={bank.id} value={bank.id}>
                  {bank.bankName}
                </option>
              ))}
            </Select>
          </div>

          <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-400">
            O parser le <span className="text-white">DTPOSTED</span>, <span className="text-white">TRNAMT</span>,{" "}
            <span className="text-white">NAME</span>, <span className="text-white">MEMO</span> e{" "}
            <span className="text-white">FITID</span>. Duplicados sao detectados antes da importacao.
          </div>

          <div className="flex items-end gap-3">
            <input ref={inputRef} type="file" accept=".ofx" className="hidden" onChange={handleFileChange} />
            <Button onClick={() => inputRef.current?.click()} disabled={isImporting}>
              <FileUp className="mr-2 size-4" />
              {isImporting ? "Lendo..." : "Upload OFX"}
            </Button>
            <Button variant="secondary" onClick={undoLastImport} disabled={!lastImportBatchId}>
              <RotateCcw className="mr-2 size-4" />
              Desfazer
            </Button>
          </div>
        </div>

        {feedback ? <p className="text-sm text-slate-300">{feedback}</p> : null}

        {previewRows.length > 0 ? (
          <>
            <div className="grid gap-3 md:grid-cols-4">
              <div className="surface rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Selecionados</p>
                <p className="mt-2 text-2xl font-semibold text-emerald-300">{previewSummary.selectedCount}</p>
              </div>
              <div className="surface rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Duplicados</p>
                <p className="mt-2 text-2xl font-semibold text-amber-300">{previewSummary.duplicateCount}</p>
              </div>
              <div className="surface rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Entradas do lote</p>
                <p className="mt-2 text-xl font-semibold text-cyan-300">{formatCurrency(previewSummary.selectedIncome)}</p>
              </div>
              <div className="surface rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Saidas do lote</p>
                <p className="mt-2 text-xl font-semibold text-rose-300">{formatCurrency(previewSummary.selectedExpense)}</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <Table>
                <TableHeader className="bg-white/5">
                  <TableRow>
                    <TableHead />
                    <TableHead>Data</TableHead>
                    <TableHead>Descricao</TableHead>
                    <TableHead className="text-right">Valor</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Banco</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {previewRows.map((row) => (
                    <TableRow key={row.candidate.externalId} className={row.duplicated ? "bg-amber-500/5" : undefined}>
                      <TableCell>
                        <Checkbox checked={row.selected} onChange={() => toggleRow(row.candidate.externalId)} />
                      </TableCell>
                      <TableCell className="text-slate-400">
                        {new Date(row.candidate.date).toLocaleDateString("pt-BR")}
                      </TableCell>
                      <TableCell className="font-medium text-white">{row.candidate.description}</TableCell>
                      <TableCell className={`text-right font-semibold ${row.candidate.type === "income" ? "text-emerald-300" : "text-rose-300"}`}>
                        {row.candidate.type === "income" ? "+" : "-"} {formatCurrency(row.candidate.amount)}
                      </TableCell>
                      <TableCell>
                        <Badge variant={row.candidate.type === "income" ? "success" : "warning"}>
                          {row.candidate.type === "income" ? "Entrada" : "Saida"}
                        </Badge>
                      </TableCell>
                      <TableCell>{selectedBank?.bankName ?? "-"}</TableCell>
                      <TableCell>{row.category}</TableCell>
                      <TableCell>
                        {row.duplicated ? <Badge variant="warning">Duplicado</Badge> : <Badge variant="success">Novo</Badge>}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="flex flex-wrap justify-end gap-3">
              <Button variant="secondary" onClick={clearPreview}>
                <XCircle className="mr-2 size-4" />
                Cancelar
              </Button>
              <Button onClick={handleImportSelected}>Importar selecionados</Button>
            </div>
          </>
        ) : null}

        {lastImportSummary ? (
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="surface rounded-2xl p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Importados</p>
              <p className="mt-2 text-2xl font-semibold text-emerald-300">{lastImportSummary.imported}</p>
            </div>
            <div className="surface rounded-2xl p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Ignorados</p>
              <p className="mt-2 text-2xl font-semibold text-amber-300">{lastImportSummary.ignored}</p>
            </div>
            <div className="surface rounded-2xl p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Ultimo lote</p>
              <p className="mt-2 text-sm font-medium text-white">{lastImportSummary.batchId ?? "Nenhum lote criado"}</p>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
