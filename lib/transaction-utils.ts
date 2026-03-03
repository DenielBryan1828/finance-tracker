import { Rule, Transaction, TransactionInput } from "@/types/finance";

export const normalizeText = (value: string) => value.trim().toLowerCase().replace(/\s+/g, " ");

export const buildTransactionFingerprint = (date: string, amount: number, description: string) =>
  `${date}|${amount.toFixed(2)}|${normalizeText(description)}`;

export const getTransactionExternalKey = (
  transaction: Pick<Transaction, "date" | "amount" | "description" | "externalId">
) => transaction.externalId ?? buildTransactionFingerprint(transaction.date, transaction.amount, transaction.description);

export const resolveTransactionCategory = (
  transaction: Pick<TransactionInput, "description" | "category" | "type" | "bankId">,
  rules: Rule[]
) => {
  const currentCategory = transaction.category?.trim();
  const shouldApplyRule = !currentCategory || currentCategory === "Importado";

  if (!shouldApplyRule) {
    return transaction.category;
  }

  const description = normalizeText(transaction.description);
  const matchingRule = [...rules]
    .filter((rule) => rule.enabled)
    .sort((left, right) => right.priority - left.priority)
    .find((rule) => {
      const matchesText = description.includes(normalizeText(rule.contains));
      const matchesType = rule.type === "any" || rule.type === transaction.type;
      const matchesBank = rule.bank === "any" || rule.bank === transaction.bankId;

      return matchesText && matchesType && matchesBank;
    });

  return matchingRule?.category ?? transaction.category;
};
