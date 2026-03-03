import { useFinanceStore } from "@/lib/finance-store";
import { Rule } from "@/types/finance";

type RuleUpsert = Partial<Omit<Rule, "id">> & Pick<Rule, "id">;

export const rulesRepository = {
  async list() {
    return useFinanceStore.getState().rules;
  },
  async upsert(payload: Omit<Rule, "id"> | RuleUpsert) {
    if ("id" in payload) {
      useFinanceStore.getState().updateRule(payload.id, payload);
      return payload.id;
    }

    useFinanceStore.getState().addRule(payload);
    return null;
  },
  async delete(id: string) {
    useFinanceStore.getState().deleteRule(id);
  },
  async toggle(id: string) {
    useFinanceStore.getState().toggleRule(id);
  }
};
