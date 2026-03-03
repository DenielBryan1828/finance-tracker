import { OfxImportCandidate, TransactionType } from "@/types/finance";

const extractTagValue = (block: string, tagName: string) => {
  const match = block.match(new RegExp(`<${tagName}>([^<\\r\\n]+)`, "i"));
  return match?.[1]?.trim() ?? "";
};

const normalizeDescription = (name: string, memo: string) => {
  const description = [name, memo].filter(Boolean).join(" - ").trim();
  return description || "Lancamento importado";
};

const toIsoDate = (rawDate: string) => {
  const digits = rawDate.replace(/\D/g, "");
  const year = digits.slice(0, 4);
  const month = digits.slice(4, 6);
  const day = digits.slice(6, 8);

  if (!year || !month || !day) {
    throw new Error(`Data OFX invalida: ${rawDate}`);
  }

  return `${year}-${month}-${day}`;
};

const buildExternalId = (fitId: string, date: string, amount: number, description: string) => {
  if (fitId) {
    return fitId;
  }

  return `${date}|${amount.toFixed(2)}|${description.trim().toLowerCase().replace(/\s+/g, " ")}`;
};

export function parseOfxTransactions(fileContent: string): OfxImportCandidate[] {
  const transactionBlocks = fileContent.match(/<STMTTRN>([\s\S]*?)(?=<STMTTRN>|<\/BANKTRANLIST>|$)/gi) ?? [];

  return transactionBlocks.map((block) => {
    const rawDate = extractTagValue(block, "DTPOSTED");
    const rawAmount = extractTagValue(block, "TRNAMT");
    const name = extractTagValue(block, "NAME");
    const memo = extractTagValue(block, "MEMO");
    const fitId = extractTagValue(block, "FITID");

    const date = toIsoDate(rawDate);
    const amount = Math.abs(Number.parseFloat(rawAmount.replace(",", ".")));
    const description = normalizeDescription(name, memo);
    const type: TransactionType = Number.parseFloat(rawAmount.replace(",", ".")) < 0 ? "expense" : "income";

    if (!Number.isFinite(amount) || amount === 0) {
      throw new Error(`Valor OFX invalido: ${rawAmount}`);
    }

    return {
      date,
      description,
      type,
      amount,
      externalId: buildExternalId(fitId, date, amount, description)
    };
  });
}
