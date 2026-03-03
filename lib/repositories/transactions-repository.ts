import { useFinanceStore } from "@/lib/finance-store";
import { OfxImportCandidate, Transaction, TransactionInput } from "@/types/finance";

type TransactionUpsert = Partial<TransactionInput> & Pick<Transaction, "id">;

export const transactionsRepository = {
  async list() {
    return useFinanceStore.getState().transactions;
  },
  async upsert(payload: TransactionInput | TransactionUpsert) {
    if ("id" in payload) {
      useFinanceStore.getState().updateTransaction(payload.id, payload);
      return payload.id;
    }

    useFinanceStore.getState().addTransaction(payload);
    return null;
  },
  async delete(id: string) {
    useFinanceStore.getState().deleteTransaction(id);
  },
  async bulkImport(items: OfxImportCandidate[], bankId: string) {
    return useFinanceStore.getState().importTransactions(items, bankId);
  },
  async undoBatch() {
    useFinanceStore.getState().undoLastImport();
  }
};
