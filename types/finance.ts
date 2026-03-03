export type TransactionType = "income" | "expense";
export type TransactionFilter = "all" | "income" | "expense";
export type RuleType = TransactionType | "any";
export type RuleBank = string | "any";
export type TransactionSource = "manual" | "ofx" | "notification";

export type Transaction = {
  id: string;
  date: string;
  description: string;
  type: TransactionType;
  category: string;
  amount: number;
  bank: string;
  bankId: string;
  externalId?: string;
  importBatchId?: string | null;
  source?: TransactionSource;
};

export type TransactionInput = Omit<Transaction, "id">;

export type BankBillStatus = "paid" | "open" | "warning";

export type Bank = {
  id: string;
  bankName: string;
  dueDate: string;
  status: BankBillStatus;
  creditLimit: number;
  color?: string;
  icon?: string;
};

export type BankInput = Omit<Bank, "id">;

export type DerivedBankBill = Bank & {
  billAmount: number;
  spentAmount: number;
  availableLimit: number;
};

export type MonthlyCashflowPoint = {
  month: string;
  income: number;
  expense: number;
};

export type SummaryMetric = {
  salary: number;
  balance: number;
  monthlyIncome: number;
  monthlyExpense: number;
  totalBills: number;
};

export type OfxImportCandidate = {
  date: string;
  description: string;
  type: TransactionType;
  amount: number;
  externalId: string;
};

export type ImportResult = {
  imported: number;
  ignored: number;
  batchId: string | null;
};

export type Rule = {
  id: string;
  contains: string;
  category: string;
  type: RuleType;
  bank: RuleBank;
  priority: number;
  enabled: boolean;
};

export type SuggestionStatus = "pending" | "confirmed" | "discarded";

export type Suggestion = {
  id: string;
  date: string;
  description: string;
  amount: number;
  bank?: string;
  rawText?: string;
  status: SuggestionStatus;
  createdAt: string;
};
