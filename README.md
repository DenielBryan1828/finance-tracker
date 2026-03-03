# Finance Tracker Frontend

Frontend de um dashboard financeiro moderno, com estado global no cliente, persistencia local e fluxo de importacao OFX com preview.

## Stack

- Next.js 14 com App Router
- TypeScript
- Tailwind CSS
- componentes base estilo shadcn/ui
- lucide-react
- recharts
- react-day-picker
- zustand

## Estrutura

```text
app/
  dashboard/page.tsx
  lancamentos/page.tsx
  bancos/page.tsx
  metas/page.tsx
components/
  dashboard/
  layout/
  ui/
hooks/
lib/
  repositories/
  finance-selectors.ts
  finance-store.ts
  mockData.ts
  ofx-parser.ts
  transaction-utils.ts
types/
  finance.ts
```

## Funcionalidades atuais

### Dashboard

- cards de salario, saldo atual, entradas, saidas e total de faturas
- calendario com selecao de mes
- ultimos lancamentos
- grafico mensal de fluxo de caixa
- cards agregados de faturas por banco

### Lancamentos

- CRUD real no frontend
- persistencia em localStorage
- filtros por mes, tipo e descricao
- importacao OFX com:
  - upload local
  - preview antes de importar
  - deduplicacao por `FITID` ou hash
  - resumo do lote
  - desfazer ultimo lote
- inbox de sugestoes com:
  - confirmar
  - descartar
  - abertura do modal ja preenchido

### Bancos

- CRUD visual de bancos
- tabela de bancos com limite, vencimento e fatura atual
- modal para criar e editar
- cards agregados continuam atualizando automaticamente

### Regras

- regras de categorizacao no store
- aplicacao automatica em:
  - criacao de lancamento
  - importacao OFX
  - confirmacao de sugestoes

### Preparacao para backend

Repositorios criados em `lib/repositories`:

- `transactionsRepository`
- `banksRepository`
- `rulesRepository`
- `suggestionsRepository`

Hoje eles usam Zustand/localStorage por baixo, mas a interface ja esta pronta para troca futura.

## Instalacao

```bash
cd C:\Projetos\finance-tracker
npm install
```

## Rodando localmente

```bash
npm run dev
```

Abra `http://localhost:3000/dashboard`.

## Comandos uteis

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Como testar manualmente

### Fluxo basico

1. Acesse `/dashboard` para validar os cards e o calendario.
2. Acesse `/lancamentos`.
3. Crie um lancamento pelo botao `Novo lancamento`.
4. Edite e exclua um lancamento existente.

### Filtros

1. Em `/lancamentos`, altere o mes.
2. Altere o tipo para `Entradas` ou `Saidas`.
3. Use a busca por descricao.

### Importacao OFX

1. Em `/lancamentos`, selecione um banco.
2. Clique em `Upload OFX`.
3. Verifique o preview do lote.
4. Confirme que duplicados aparecem desmarcados.
5. Clique em `Importar selecionados`.
6. Teste `Desfazer`.

### Sugestoes

1. Em `/lancamentos`, abra a aba `Sugestoes`.
2. Clique em `Confirmar` para abrir o modal preenchido.
3. Ajuste categoria e banco se necessario.
4. Salve o lancamento.
5. Clique em `Descartar` para remover uma sugestao da fila.

### Bancos

1. Acesse `/bancos`.
2. Clique em `Novo banco`.
3. Cadastre um banco com limite e vencimento.
4. Edite um banco existente.
5. Exclua um banco.

## Observacoes

- Os dados ficam no `localStorage`.
- O botao de reset continua disponivel via store (`resetData()`), embora ainda nao haja botao visual dedicado.
- Se houver problema no `build` com `.next/trace`, normalmente existe um `next dev` ainda aberto usando a pasta.

## Evolucao futura para backend

1. Trocar os mocks por chamadas reais.
2. Manter Zustand como cache/estado do cliente.
3. Substituir a implementacao atual dos repositories por Supabase ou API propria.
4. Levar sugestoes, regras e OFX para sincronizacao remota.
