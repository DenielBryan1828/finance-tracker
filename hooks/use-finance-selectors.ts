"use client";

import { useMemo } from "react";

import {
  deriveBankBills,
  deriveCashflowSeries,
  deriveSummaryMetrics,
  filterTransactions
} from "@/lib/finance-selectors";
import { useFinanceStore } from "@/lib/finance-store";

export function useFinanceSelectors() {
  const transactions = useFinanceStore((state) => state.transactions);
  const banks = useFinanceStore((state) => state.banks);
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const selectedTypeFilter = useFinanceStore((state) => state.selectedTypeFilter);

  const filteredTransactions = useMemo(
    () => filterTransactions(transactions, selectedMonth, selectedTypeFilter),
    [selectedMonth, selectedTypeFilter, transactions]
  );
  const summaryMetrics = useMemo(
    () => deriveSummaryMetrics(transactions, banks, selectedMonth),
    [banks, selectedMonth, transactions]
  );
  const bankBills = useMemo(
    () => deriveBankBills(banks, transactions, selectedMonth),
    [banks, selectedMonth, transactions]
  );
  const monthlyCashflow = useMemo(() => deriveCashflowSeries(transactions), [transactions]);

  return {
    filteredTransactions,
    summaryMetrics,
    bankBills,
    monthlyCashflow
  };
}
