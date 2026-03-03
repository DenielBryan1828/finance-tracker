import { useFinanceStore } from "@/lib/finance-store";
import { Suggestion } from "@/types/finance";

type SuggestionInsert = Omit<Suggestion, "id" | "status" | "createdAt">;

export const suggestionsRepository = {
  async list() {
    return useFinanceStore.getState().suggestions;
  },
  async create(payload: SuggestionInsert) {
    useFinanceStore.getState().addSuggestion(payload);
  },
  async confirm(id: string) {
    useFinanceStore.getState().confirmSuggestion(id);
  },
  async discard(id: string) {
    useFinanceStore.getState().discardSuggestion(id);
  }
};
