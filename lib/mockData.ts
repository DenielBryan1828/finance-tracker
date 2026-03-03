import { Bank, Rule, Suggestion, Transaction } from "@/types/finance";

export const transactionsMock: Transaction[] = [
  {
    id: "trx_1",
    date: "2026-03-24",
    description: "Salario",
    type: "income",
    category: "Renda",
    amount: 12500,
    bank: "Itau",
    bankId: "itau",
    source: "manual"
  },
  {
    id: "trx_2",
    date: "2026-03-23",
    description: "Supermercado",
    type: "expense",
    category: "Alimentacao",
    amount: 450.8,
    bank: "Nubank",
    bankId: "nubank",
    source: "manual"
  },
  {
    id: "trx_3",
    date: "2026-03-22",
    description: "Aluguel",
    type: "expense",
    category: "Moradia",
    amount: 2500,
    bank: "Santander",
    bankId: "santander",
    source: "manual"
  },
  {
    id: "trx_4",
    date: "2026-03-20",
    description: "Freelance",
    type: "income",
    category: "Extra",
    amount: 2200,
    bank: "Mercado Pago",
    bankId: "mercado-pago",
    source: "manual"
  },
  {
    id: "trx_5",
    date: "2026-03-19",
    description: "Academia",
    type: "expense",
    category: "Saude",
    amount: 120,
    bank: "Nubank",
    bankId: "nubank",
    source: "manual"
  },
  {
    id: "trx_6",
    date: "2026-03-18",
    description: "Assinaturas",
    type: "expense",
    category: "Servicos",
    amount: 89.9,
    bank: "Itau",
    bankId: "itau",
    source: "manual"
  },
  {
    id: "trx_7",
    date: "2026-02-25",
    description: "Salario",
    type: "income",
    category: "Renda",
    amount: 11800,
    bank: "Itau",
    bankId: "itau",
    source: "manual"
  },
  {
    id: "trx_8",
    date: "2026-02-18",
    description: "Combustivel",
    type: "expense",
    category: "Transporte",
    amount: 320,
    bank: "Santander",
    bankId: "santander",
    source: "manual"
  },
  {
    id: "trx_9",
    date: "2026-01-20",
    description: "Bonus",
    type: "income",
    category: "Renda",
    amount: 2500,
    bank: "Itau",
    bankId: "itau",
    source: "manual"
  }
];

export const banksMock: Bank[] = [
  {
    id: "nubank",
    bankName: "Nubank",
    dueDate: "2026-03-05",
    status: "warning",
    creditLimit: 6000,
    color: "#8b5cf6",
    icon: "credit-card"
  },
  {
    id: "itau",
    bankName: "Itau",
    dueDate: "2026-03-12",
    status: "open",
    creditLimit: 8500,
    color: "#f97316",
    icon: "landmark"
  },
  {
    id: "santander",
    bankName: "Santander",
    dueDate: "2026-03-02",
    status: "paid",
    creditLimit: 7000,
    color: "#ef4444",
    icon: "wallet-cards"
  },
  {
    id: "mercado-pago",
    bankName: "Mercado Pago",
    dueDate: "2026-03-28",
    status: "open",
    creditLimit: 3000,
    color: "#38bdf8",
    icon: "credit-card"
  }
];

export const rulesMock: Rule[] = [
  {
    id: "rule_market",
    contains: "supermercado",
    category: "Alimentacao",
    type: "expense",
    bank: "any",
    priority: 100,
    enabled: true
  },
  {
    id: "rule_rent",
    contains: "aluguel",
    category: "Moradia",
    type: "expense",
    bank: "any",
    priority: 100,
    enabled: true
  },
  {
    id: "rule_salary",
    contains: "salario",
    category: "Renda",
    type: "income",
    bank: "any",
    priority: 100,
    enabled: true
  }
];

export const suggestionsMock: Suggestion[] = [
  {
    id: "suggestion_1",
    date: "2026-03-25",
    description: "Uber trip centro",
    amount: 36.5,
    bank: "Nubank",
    rawText: "Compra detectada no cartao Nubank: Uber trip centro - R$ 36,50",
    status: "pending",
    createdAt: "2026-03-25T09:10:00.000Z"
  },
  {
    id: "suggestion_2",
    date: "2026-03-24",
    description: "Pix recebido freelance",
    amount: 850,
    bank: "Itau",
    rawText: "Entrada via Pix identificada: freelance cliente ACME",
    status: "pending",
    createdAt: "2026-03-24T15:42:00.000Z"
  }
];
