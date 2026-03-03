"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { banksMock, rulesMock, suggestionsMock, transactionsMock } from "@/lib/mockData";
import { buildTransactionFingerprint, getTransactionExternalKey, resolveTransactionCategory } from "@/lib/transaction-utils";
import {
  Bank,
  BankInput,
  ImportResult,
  OfxImportCandidate,
  Rule,
  Suggestion,
  Transaction,
  TransactionFilter,
  TransactionInput
} from "@/types/finance";

const STORAGE_KEY = "finance-tracker-store";

type SuggestionInput = Omit<Suggestion, "id" | "status" | "createdAt">;

type FinanceState = {
  transactions: Transaction[];
  banks: Bank[];
  rules: Rule[];
  suggestions: Suggestion[];
  selectedMonth: string;
  selectedTypeFilter: TransactionFilter;
  selectedDate: Date | null;
  lastImportBatchId: string | null;
  lastImportSummary: ImportResult | null;
  isTransactionModalOpen: boolean;
  editingTransactionId: string | null;
  transactionDraft: TransactionInput | null;
  setSelectedMonth: (month: string) => void;
  setSelectedTypeFilter: (filter: TransactionFilter) => void;
  setSelectedDate: (date: Date | null) => void;
  openTransactionModal: (transactionId?: string | null, draft?: Partial<TransactionInput> | null) => void;
  closeTransactionModal: () => void;
  addTransaction: (data: TransactionInput) => void;
  updateTransaction: (id: string, partial: Partial<TransactionInput>) => void;
  deleteTransaction: (id: string) => void;
  addBank: (data: BankInput) => void;
  updateBank: (id: string, partial: Partial<BankInput>) => void;
  deleteBank: (id: string) => void;
  addRule: (rule: Omit<Rule, "id">) => void;
  updateRule: (id: string, partial: Partial<Omit<Rule, "id">>) => void;
  deleteRule: (id: string) => void;
  toggleRule: (id: string) => void;
  applyRulesToTransaction: (transaction: TransactionInput) => TransactionInput;
  addSuggestion: (payload: SuggestionInput) => void;
  confirmSuggestion: (id: string) => void;
  discardSuggestion: (id: string) => void;
  importTransactions: (items: OfxImportCandidate[], bankId: string) => ImportResult;
  undoLastImport: () => void;
  resetData: () => void;
};

type PersistedFinanceState = Pick<
  FinanceState,
  | "transactions"
  | "banks"
  | "rules"
  | "suggestions"
  | "selectedMonth"
  | "selectedTypeFilter"
  | "selectedDate"
  | "lastImportBatchId"
  | "lastImportSummary"
>;

const getInitialMonth = () => {
  const sorted = [...transactionsMock].sort((a, b) => b.date.localeCompare(a.date));
  return sorted[0]?.date.slice(0, 7) ?? new Date().toISOString().slice(0, 7);
};

const createId = (prefix: string) => `${prefix}_${Math.random().toString(36).slice(2, 10)}`;

const withDefaultTransactionFields = (data: TransactionInput): TransactionInput => ({
  ...data,
  source: data.source ?? "manual",
  importBatchId: data.importBatchId ?? null
});

const buildInitialState = () => {
  const initialMonth = getInitialMonth();

  return {
    transactions: transactionsMock,
    banks: banksMock,
    rules: rulesMock,
    suggestions: suggestionsMock,
    selectedMonth: initialMonth,
    selectedTypeFilter: "all" as TransactionFilter,
    selectedDate: new Date(`${initialMonth}-01T12:00:00`),
    lastImportBatchId: null,
    lastImportSummary: null,
    isTransactionModalOpen: false,
    editingTransactionId: null,
    transactionDraft: null
  };
};

const createDraftTransaction = (
  banks: Bank[],
  selectedDate: Date | null,
  draft?: Partial<TransactionInput> | null
): TransactionInput => {
  const fallbackBank = banks[0];
  const defaultDate = selectedDate ? selectedDate.toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);

  return withDefaultTransactionFields({
    date: draft?.date ?? defaultDate,
    description: draft?.description ?? "",
    category: draft?.category ?? "",
    type: draft?.type ?? "expense",
    amount: draft?.amount ?? 0,
    bank: draft?.bank ?? fallbackBank?.bankName ?? "",
    bankId: draft?.bankId ?? fallbackBank?.id ?? "",
    externalId: draft?.externalId,
    importBatchId: draft?.importBatchId ?? null,
    source: draft?.source ?? "manual"
  });
};

const applyRules = (transaction: TransactionInput, rules: Rule[]) => ({
  ...withDefaultTransactionFields(transaction),
  category: resolveTransactionCategory(withDefaultTransactionFields(transaction), rules)
});

const storage = createJSONStorage<PersistedFinanceState>(() => localStorage);

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      ...buildInitialState(),
      setSelectedMonth: (month) =>
        set(() => ({
          selectedMonth: month,
          selectedDate: new Date(`${month}-01T12:00:00`)
        })),
      setSelectedTypeFilter: (filter) =>
        set(() => ({
          selectedTypeFilter: filter,
          lastImportSummary: null
        })),
      setSelectedDate: (date) =>
        set(() => ({
          selectedDate: date,
          selectedMonth: date ? date.toISOString().slice(0, 7) : getInitialMonth()
        })),
      openTransactionModal: (transactionId = null, draft = null) =>
        set((state) => ({
          isTransactionModalOpen: true,
          editingTransactionId: transactionId,
          transactionDraft: transactionId ? null : createDraftTransaction(state.banks, state.selectedDate, draft)
        })),
      closeTransactionModal: () =>
        set(() => ({
          isTransactionModalOpen: false,
          editingTransactionId: null,
          transactionDraft: null
        })),
      addTransaction: (data) =>
        set((state) => {
          const normalizedTransaction = applyRules(data, state.rules);

          return {
            transactions: [
              {
                ...normalizedTransaction,
                id: createId("trx")
              },
              ...state.transactions
            ],
            selectedMonth: normalizedTransaction.date.slice(0, 7),
            selectedDate: new Date(`${normalizedTransaction.date}T12:00:00`),
            isTransactionModalOpen: false,
            editingTransactionId: null,
            transactionDraft: null
          };
        }),
      updateTransaction: (id, partial) =>
        set((state) => ({
          transactions: state.transactions.map((transaction) =>
            transaction.id === id ? { ...transaction, ...partial } : transaction
          ),
          isTransactionModalOpen: false,
          editingTransactionId: null,
          transactionDraft: null
        })),
      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((transaction) => transaction.id !== id)
        })),
      addBank: (data) =>
        set((state) => ({
          banks: [
            ...state.banks,
            {
              ...data,
              id: createId("bank"),
              dueDate: data.dueDate || new Date().toISOString().slice(0, 10)
            }
          ]
        })),
      updateBank: (id, partial) =>
        set((state) => ({
          banks: state.banks.map((bank) => (bank.id === id ? { ...bank, ...partial } : bank))
        })),
      deleteBank: (id) =>
        set((state) => ({
          banks: state.banks.filter((bank) => bank.id !== id),
          transactions: state.transactions.filter((transaction) => transaction.bankId !== id)
        })),
      addRule: (rule) =>
        set((state) => ({
          rules: [
            ...state.rules,
            {
              ...rule,
              id: createId("rule")
            }
          ]
        })),
      updateRule: (id, partial) =>
        set((state) => ({
          rules: state.rules.map((rule) => (rule.id === id ? { ...rule, ...partial } : rule))
        })),
      deleteRule: (id) =>
        set((state) => ({
          rules: state.rules.filter((rule) => rule.id !== id)
        })),
      toggleRule: (id) =>
        set((state) => ({
          rules: state.rules.map((rule) => (rule.id === id ? { ...rule, enabled: !rule.enabled } : rule))
        })),
      applyRulesToTransaction: (transaction) => {
        let output = transaction;

        set((state) => {
          output = applyRules(transaction, state.rules);
          return state;
        });

        return output;
      },
      addSuggestion: (payload) =>
        set((state) => ({
          suggestions: [
            {
              ...payload,
              id: createId("suggestion"),
              status: "pending",
              createdAt: new Date().toISOString()
            },
            ...state.suggestions
          ]
        })),
      confirmSuggestion: (id) =>
        set((state) => {
          const suggestion = state.suggestions.find((item) => item.id === id);
          if (!suggestion) {
            return state;
          }

          const matchedBank = state.banks.find((bank) => bank.bankName === suggestion.bank) ?? state.banks[0];
          const draft = createDraftTransaction(state.banks, state.selectedDate, {
            date: suggestion.date,
            description: suggestion.description,
            category: "Importado",
            type: suggestion.amount >= 0 ? "income" : "expense",
            amount: Math.abs(suggestion.amount),
            bank: matchedBank?.bankName ?? suggestion.bank ?? "",
            bankId: matchedBank?.id ?? "",
            source: "notification"
          });

          return {
            suggestions: state.suggestions.map((item) =>
              item.id === id ? { ...item, status: "confirmed" } : item
            ),
            isTransactionModalOpen: true,
            editingTransactionId: null,
            transactionDraft: draft
          };
        }),
      discardSuggestion: (id) =>
        set((state) => ({
          suggestions: state.suggestions.map((item) =>
            item.id === id ? { ...item, status: "discarded" } : item
          )
        })),
      importTransactions: (items, bankId) => {
        let result: ImportResult = { imported: 0, ignored: items.length, batchId: null };

        set((state) => {
          const selectedBank = state.banks.find((bank) => bank.id === bankId);
          if (!selectedBank) {
            return state;
          }

          const existingIds = new Set(
            state.transactions.map((transaction) => getTransactionExternalKey(transaction))
          );

          const uniqueCandidates = items.filter((item) => {
            const dedupeId = item.externalId || buildTransactionFingerprint(item.date, item.amount, item.description);
            if (existingIds.has(dedupeId)) {
              return false;
            }

            existingIds.add(dedupeId);
            return true;
          });

          const batchId = uniqueCandidates.length > 0 ? createId("import") : null;
          const importedTransactions: Transaction[] = uniqueCandidates.map((item) => {
            const baseTransaction: TransactionInput = {
              date: item.date,
              description: item.description,
              type: item.type,
              category: "Importado",
              amount: item.amount,
              bank: selectedBank.bankName,
              bankId: selectedBank.id,
              externalId: item.externalId || buildTransactionFingerprint(item.date, item.amount, item.description),
              importBatchId: batchId,
              source: "ofx"
            };

            return {
              ...applyRules(baseTransaction, state.rules),
              id: createId("trx")
            };
          });

          result = {
            imported: importedTransactions.length,
            ignored: items.length - importedTransactions.length,
            batchId
          };

          if (importedTransactions.length === 0) {
            return {
              ...state,
              lastImportBatchId: null,
              lastImportSummary: result
            };
          }

          const latestMonth = importedTransactions
            .map((transaction) => transaction.date.slice(0, 7))
            .sort((left, right) => right.localeCompare(left))[0];

          return {
            ...state,
            transactions: [...importedTransactions, ...state.transactions],
            selectedMonth: latestMonth,
            selectedDate: new Date(`${latestMonth}-01T12:00:00`),
            lastImportBatchId: batchId,
            lastImportSummary: result
          };
        });

        return result;
      },
      undoLastImport: () =>
        set((state) => {
          if (!state.lastImportBatchId) {
            return state;
          }

          return {
            ...state,
            transactions: state.transactions.filter(
              (transaction) => transaction.importBatchId !== state.lastImportBatchId
            ),
            lastImportBatchId: null,
            lastImportSummary: null
          };
        }),
      resetData: () => {
        if (typeof window !== "undefined") {
          window.localStorage.removeItem(STORAGE_KEY);
        }

        set(() => buildInitialState());
      }
    }),
    {
      name: STORAGE_KEY,
      storage,
      partialize: (state) => ({
        transactions: state.transactions,
        banks: state.banks,
        rules: state.rules,
        suggestions: state.suggestions,
        selectedMonth: state.selectedMonth,
        selectedTypeFilter: state.selectedTypeFilter,
        selectedDate: state.selectedDate,
        lastImportBatchId: state.lastImportBatchId,
        lastImportSummary: state.lastImportSummary
      }),
      merge: (persistedState, currentState) => {
        const hydratedState = (persistedState as Partial<PersistedFinanceState>) ?? {};

        return {
          ...currentState,
          ...hydratedState,
          selectedDate:
            typeof hydratedState.selectedDate === "string"
              ? new Date(hydratedState.selectedDate)
              : hydratedState.selectedDate ?? currentState.selectedDate,
          isTransactionModalOpen: false,
          editingTransactionId: null,
          transactionDraft: null
        };
      }
    }
  )
);
