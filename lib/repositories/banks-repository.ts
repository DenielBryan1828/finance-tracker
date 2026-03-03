import { useFinanceStore } from "@/lib/finance-store";
import { Bank, BankInput } from "@/types/finance";

type BankUpsert = Partial<BankInput> & Pick<Bank, "id">;

export const banksRepository = {
  async list() {
    return useFinanceStore.getState().banks;
  },
  async upsert(payload: BankInput | BankUpsert) {
    if ("id" in payload) {
      useFinanceStore.getState().updateBank(payload.id, payload);
      return payload.id;
    }

    useFinanceStore.getState().addBank(payload);
    return null;
  },
  async delete(id: string) {
    useFinanceStore.getState().deleteBank(id);
  }
};
