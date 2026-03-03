# Finance Tracker

## Visao geral

`Finance Tracker` e um frontend em `Next.js 14` com `App Router`, `TypeScript` e `Tailwind CSS`, com interface estilo dashboard SaaS em dark mode.

O projeto foi estruturado para evoluir em etapas, preservando a UI inicial e adicionando comportamento real no frontend antes da integracao com backend.

## Stack atual

- `Next.js 14`
- `React`
- `TypeScript`
- `Tailwind CSS`
- componentes base estilo `shadcn/ui`
- `lucide-react`
- `recharts`
- `react-day-picker`
- `zustand`

## Estrutura principal

### Rotas

- `/dashboard`
- `/lancamentos`
- `/bancos`
- `/metas`

### Pastas principais

- `app/`
- `components/layout/`
- `components/dashboard/`
- `components/ui/`
- `hooks/`
- `lib/`
- `types/`

## Componentes principais

### Layout

- `components/layout/sidebar.tsx`
  Sidebar fixa com navegacao principal.

- `components/layout/topbar.tsx`
  Topbar com titulo, subtitulo e botao de novo lancamento.

### Dashboard

- `components/dashboard/summary-cards.tsx`
  Cards de salario, saldo atual, entradas, saidas e total de faturas.

- `components/dashboard/calendar-widget.tsx`
  Calendario com selecao de data e seletor de mes.

- `components/dashboard/transactions-table.tsx`
  Tabela de lancamentos com suporte a lista filtrada, edicao e exclusao.

- `components/dashboard/bank-bills-cards.tsx`
  Cards de bancos com fatura atual, gasto e limite disponivel.

- `components/dashboard/cashflow-chart.tsx`
  Grafico mensal de entradas e saidas.

- `components/dashboard/transaction-modal.tsx`
  Modal de criacao e edicao de lancamentos.

- `components/dashboard/ofx-import-card.tsx`
  Importacao de extrato OFX no frontend.

## Tipos e modelo de dados

Arquivo principal:

- `types/finance.ts`

Tipos atuais:

- `Transaction`
- `TransactionInput`
- `TransactionType`
- `TransactionFilter`
- `Bank`
- `BankInput`
- `DerivedBankBill`
- `MonthlyCashflowPoint`
- `SummaryMetric`
- `OfxImportCandidate`
- `ImportResult`
- `Rule`
- `Suggestion`

### Estrutura atual de Transaction

- `id`
- `date`
- `description`
- `type`
- `category`
- `amount`
- `bank`
- `bankId`
- `externalId?`
- `importBatchId?`

## Dados iniciais

Arquivo:

- `lib/mockData.ts`

Atualmente o projeto usa dados mockados como carga inicial para:

- transacoes
- bancos

Esses dados servem como base para o estado global e tambem para restauracao via `resetData()`.

## Estado global

Arquivo principal:

- `lib/finance-store.ts`

O projeto usa `Zustand` como estado global.

### Estado armazenado

- `transactions`
- `banks`
- `selectedMonth`
- `selectedTypeFilter`
- `selectedDate`
- `lastImportBatchId`
- `lastImportSummary`
- `rules`
- `suggestions`
- `isTransactionModalOpen`
- `editingTransactionId`
- `transactionDraft`

### Acoes implementadas

- `setSelectedMonth`
- `setSelectedTypeFilter`
- `setSelectedDate`
- `openTransactionModal`
- `closeTransactionModal`
- `addTransaction`
- `updateTransaction`
- `deleteTransaction`
- `addBank`
- `updateBank`
- `deleteBank`
- `importTransactions`
- `undoLastImport`
- `addSuggestion`
- `confirmSuggestion`
- `discardSuggestion`
- `resetData`

## Selectors e hooks

### Selectors

Arquivo:

- `lib/finance-selectors.ts`

Responsavel por:

- filtrar transacoes por mes e tipo
- calcular resumo do dashboard
- calcular faturas por banco
- montar serie de fluxo de caixa mensal

### Hooks

- `hooks/use-finance-selectors.ts`
  Conecta o store aos selectors derivados.

- `hooks/use-finance-data.ts`
  Exposicao centralizada de estado, acoes e dados derivados para a UI.

## O que foi implementado por etapa

## Etapa 1 - Estado global + CRUD real

Foi substituido o uso direto de mocks na UI por um store global com CRUD funcional no frontend.

### Entregas

- migracao da UI para `Zustand`
- calculo dinamico dos cards do dashboard
- modal funcional de novo lancamento
- edicao de lancamento
- exclusao de lancamento
- calendario conectado ao estado global
- tabela e cards consumindo estado real

## Etapa 2 - Persistencia com localStorage

Foi adicionada persistencia automatica no navegador, mantendo compatibilidade com SSR.

### Entregas

- persistencia com `zustand/middleware`
- armazenamento de:
  - `transactions`
  - `banks`
  - `selectedMonth`
  - `selectedTypeFilter`
  - `selectedDate`
  - `lastImportBatchId`
  - `lastImportSummary`
- hidratacao segura do `selectedDate`
- exclusao dos estados de UI da persistencia:
  - `isTransactionModalOpen`
  - `editingTransactionId`
- funcao `resetData()`

## Etapa 3 - Filtros reais por mes e tipo

Foi completado o fluxo de filtros no frontend.

### Entregas

- `CalendarWidget` atualizando o mes global
- pagina `/lancamentos` com:
  - seletor de mes
  - seletor de tipo
  - busca por descricao
- `TransactionsTable` respeitando os filtros recebidos
- dashboard refletindo o mes selecionado

## Etapa 4 - Importacao de OFX

Foi criada importacao local de extrato OFX, sem backend.

### Arquivos principais

- `components/dashboard/ofx-import-card.tsx`
- `lib/ofx-parser.ts`
- `lib/finance-store.ts`

### Entregas

- upload de arquivo `.ofx`
- leitura no browser
- parser leve sem dependencia pesada
- leitura das tags:
  - `DTPOSTED`
  - `TRNAMT`
  - `NAME`
  - `MEMO`
  - `FITID`
- conversao para transacoes do app
- definicao de:
  - `type`
  - `amount`
  - `description`
  - `category = "Importado"`
- escolha manual do banco antes da importacao
- deduplicacao por `FITID`
- fallback de deduplicacao por hash simples com `date + amount + description`
- resumo de importados e ignorados
- rollback do ultimo lote com `undoLastImport()`

## Etapa 5 - Preview OFX, regras, sugestoes e bancos

Foi expandido o fluxo operacional do app com preview de OFX, motor de regras, inbox de sugestoes e CRUD visual de bancos.

### Entregas

- preview OFX antes da importacao
- selecao manual por linha
- bloqueio de duplicados ja no preview
- resumo do lote em tempo real
- tipo `Rule` e motor de regras por prioridade
- aplicacao automatica de categoria em:
  - criacao manual
  - importacao OFX
  - confirmacao de sugestoes
- tipo `Suggestion`
- inbox de sugestoes pendentes
- confirmacao de sugestao abrindo o modal preenchido
- descarte de sugestoes
- CRUD visual de bancos em `/bancos`
- camada `lib/repositories` pronta para futura troca de backend

## Comportamento atual das telas

### Dashboard

Mostra:

- resumo financeiro do mes selecionado
- ultimos lancamentos
- calendario
- grafico de fluxo mensal
- cards de faturas por banco

### Lancamentos

Permite:

- criar lancamento
- editar lancamento
- excluir lancamento
- filtrar por mes
- filtrar por tipo
- buscar por descricao
- importar OFX
- desfazer ultimo lote importado
- revisar sugestoes pendentes
- confirmar sugestao antes de salvar como transacao real
- descartar sugestao

### Bancos

Mostra a visao atual dos bancos cadastrados com seus limites e dados agregados.

### Metas

Pagina estrutural pronta para evolucao futura.

## Validacao realizada

Depois das etapas implementadas, o projeto foi validado repetidamente com:

- `npm run lint`
- `npm run build`

Status atual:

- `lint` passando
- `build` passando

## Limitacoes atuais

Ainda nao foi implementado:

- backend
- Supabase
- autenticacao
- persistencia remota
- CRUD visual de regras
- relatorios avancados
- CRUD completo visual para metas

## Proximos passos recomendados

### Etapa 5 sugerida

- CRUD visual de regras
- refinamento de metas
- KPIs adicionais
- melhorias de UX para sugestoes/notificacoes

### Integracao futura com backend

Quando entrar backend, a transicao natural e:

1. trocar `mockData.ts` por chamadas a API
2. manter `Zustand` como camada de estado cliente
3. usar `Supabase` para:
   - `transactions`
   - `banks`
   - `goals`
   - usuarios
4. mover deduplicacao OFX para camada compartilhada entre frontend e backend, se necessario

## Arquivos mais importantes hoje

- `app/dashboard/page.tsx`
- `app/lancamentos/page.tsx`
- `components/dashboard/transaction-modal.tsx`
- `components/dashboard/ofx-import-card.tsx`
- `components/dashboard/transactions-table.tsx`
- `components/dashboard/calendar-widget.tsx`
- `components/dashboard/suggestions-inbox.tsx`
- `components/dashboard/bank-modal.tsx`
- `lib/finance-store.ts`
- `lib/finance-selectors.ts`
- `lib/ofx-parser.ts`
- `lib/repositories/index.ts`
- `lib/transaction-utils.ts`
- `hooks/use-finance-data.ts`
- `types/finance.ts`
