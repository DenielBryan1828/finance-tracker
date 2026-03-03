"use client";

import { useFinanceStore } from "@/lib/finance-store";
import { useFinanceSelectors } from "@/hooks/use-finance-selectors";

export function useFinanceData() {
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const selectedTypeFilter = useFinanceStore((state) => state.selectedTypeFilter);
  const selectedDate = useFinanceStore((state) => state.selectedDate);
  const suggestions = useFinanceStore((state) => state.suggestions);
  const setSelectedMonth = useFinanceStore((state) => state.setSelectedMonth);
  const setSelectedTypeFilter = useFinanceStore((state) => state.setSelectedTypeFilter);
  const setSelectedDate = useFinanceStore((state) => state.setSelectedDate);
  const openTransactionModal = useFinanceStore((state) => state.openTransactionModal);
  const closeTransactionModal = useFinanceStore((state) => state.closeTransactionModal);
  const addTransaction = useFinanceStore((state) => state.addTransaction);
  const updateTransaction = useFinanceStore((state) => state.updateTransaction);
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction);
  const addBank = useFinanceStore((state) => state.addBank);
  const updateBank = useFinanceStore((state) => state.updateBank);
  const deleteBank = useFinanceStore((state) => state.deleteBank);
  const importTransactions = useFinanceStore((state) => state.importTransactions);
  const undoLastImport = useFinanceStore((state) => state.undoLastImport);
  const resetData = useFinanceStore((state) => state.resetData);
  const lastImportBatchId = useFinanceStore((state) => state.lastImportBatchId);
  const lastImportSummary = useFinanceStore((state) => state.lastImportSummary);
  const isTransactionModalOpen = useFinanceStore((state) => state.isTransactionModalOpen);
  const editingTransactionId = useFinanceStore((state) => state.editingTransactionId);
  const transactionDraft = useFinanceStore((state) => state.transactionDraft);
  const allTransactions = useFinanceStore((state) => state.transactions);
  const banks = useFinanceStore((state) => state.banks);
  const rules = useFinanceStore((state) => state.rules);
  const addRule = useFinanceStore((state) => state.addRule);
  const updateRule = useFinanceStore((state) => state.updateRule);
  const deleteRule = useFinanceStore((state) => state.deleteRule);
  const toggleRule = useFinanceStore((state) => state.toggleRule);
  const applyRulesToTransaction = useFinanceStore((state) => state.applyRulesToTransaction);
  const addSuggestion = useFinanceStore((state) => state.addSuggestion);
  const confirmSuggestion = useFinanceStore((state) => state.confirmSuggestion);
  const discardSuggestion = useFinanceStore((state) => state.discardSuggestion);
  const { summaryMetrics, filteredTransactions, bankBills, monthlyCashflow } = useFinanceSelectors();

  return {
    allTransactions,
    banks,
    rules,
    suggestions,
    selectedMonth,
    selectedTypeFilter,
    selectedDate,
    setSelectedMonth,
    setSelectedTypeFilter,
    setSelectedDate,
    openTransactionModal,
    closeTransactionModal,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    addBank,
    updateBank,
    deleteBank,
    addRule,
    updateRule,
    deleteRule,
    toggleRule,
    applyRulesToTransaction,
    addSuggestion,
    confirmSuggestion,
    discardSuggestion,
    importTransactions,
    undoLastImport,
    resetData,
    lastImportBatchId,
    lastImportSummary,
    isTransactionModalOpen,
    editingTransactionId,
    transactionDraft,
    summaryMetrics,
    transactions: filteredTransactions,
    bankBills,
    monthlyCashflow
  };
}
