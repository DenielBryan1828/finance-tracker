import { format, parseISO } from "date-fns";

import { Bank, DerivedBankBill, MonthlyCashflowPoint, SummaryMetric, Transaction, TransactionFilter } from "@/types/finance";

export function matchesMonth(date: string, month: string) {
  return date.slice(0, 7) === month;
}

export function filterTransactions(
  transactions: Transaction[],
  selectedMonth: string,
  selectedTypeFilter: TransactionFilter
) {
  return transactions
    .filter((transaction) => matchesMonth(transaction.date, selectedMonth))
    .filter((transaction) => selectedTypeFilter === "all" || transaction.type === selectedTypeFilter)
    .sort((left, right) => right.date.localeCompare(left.date));
}

export function deriveSummaryMetrics(transactions: Transaction[], banks: Bank[], selectedMonth: string): SummaryMetric {
  const monthlyTransactions = transactions.filter((transaction) => matchesMonth(transaction.date, selectedMonth));
  const salary = monthlyTransactions
    .filter((transaction) => transaction.type === "income" && transaction.category.toLowerCase() === "renda")
    .reduce((total, transaction) => total + transaction.amount, 0);
  const monthlyIncome = monthlyTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);
  const monthlyExpense = monthlyTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);
  const balance = transactions.reduce(
    (total, transaction) => total + (transaction.type === "income" ? transaction.amount : -transaction.amount),
    0
  );
  const totalBills = deriveBankBills(banks, transactions, selectedMonth).reduce((total, bank) => total + bank.billAmount, 0);

  return {
    salary,
    balance,
    monthlyIncome,
    monthlyExpense,
    totalBills
  };
}

export function deriveBankBills(banks: Bank[], transactions: Transaction[], selectedMonth: string): DerivedBankBill[] {
  return banks.map((bank) => {
    const spentAmount = transactions
      .filter((transaction) => transaction.bankId === bank.id && matchesMonth(transaction.date, selectedMonth))
      .filter((transaction) => transaction.type === "expense")
      .reduce((total, transaction) => total + transaction.amount, 0);

    const availableLimit = Math.max(bank.creditLimit - spentAmount, 0);

    return {
      ...bank,
      billAmount: spentAmount,
      spentAmount,
      availableLimit
    };
  });
}

export function deriveCashflowSeries(transactions: Transaction[]): MonthlyCashflowPoint[] {
  const groups = new Map<string, { income: number; expense: number }>();

  for (const transaction of transactions) {
    const key = transaction.date.slice(0, 7);
    const current = groups.get(key) ?? { income: 0, expense: 0 };
    if (transaction.type === "income") {
      current.income += transaction.amount;
    } else {
      current.expense += transaction.amount;
    }
    groups.set(key, current);
  }

  return [...groups.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([month, values]) => ({
      month: format(parseISO(`${month}-01`), "MMM"),
      income: values.income,
      expense: values.expense
    }));
}
