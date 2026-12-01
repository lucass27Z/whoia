# who.ia.br

Landing page + mini-produto de demonstração de uma **camada de confiança para agentes de IA**: o usuário conecta suas ferramentas uma vez, define o escopo de cada agente (leitura, escrita, exclusão) e revoga tudo com um clique.

Projeto de portfólio construído para exercitar, de ponta a ponta, as competências de uma vaga de **Desenvolvedor(a) Front-end**. Marca, textos e depoimentos são fictícios.

## Stack

- **Next.js 15** (App Router, Server Components, Route Handlers)
- **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** (tokens de design via `@theme`)
- **TanStack React Query v5** (estado de servidor, cache e invalidação)
- **Zustand v5** (estado local do formulário de consentimento)
- **Jest** + **React Testing Library** + **user-event**

## Como rodar

```bash
npm install
npm run dev          # http://localhost:3000
```

Outros scripts:

- `npm test`: roda a suíte de testes (42+ casos)
- `npm run test:coverage`: testes com relatório de cobertura
- `npm run typecheck`: checagem do TypeScript sem emitir arquivos
- `npm run lint`: ESLint (config do Next)
- `npm run build && npm start`: build de produção

> **Windows:** os scripts de teste usam `--runInBand`. Em algumas máquinas o binário nativo do SWC falha ao ser carregado por vários workers do Jest em paralelo ("DLL initialization routine failed"); em um único processo funciona normalmente.

## Arquitetura

```
src/
├── app/
│   ├── api/                  # API REST (Route Handlers)
│   ├── layout.tsx            # fontes, metadata, skip link, providers
│   ├── page.tsx              # composição das seções
│   └── providers.tsx         # QueryClientProvider
├── components/
│   ├── layout/               # Header (menu mobile acessível), Footer
│   ├── sections/             # seções da landing (Hero, Catálogo, Consentimento…)
│   └── ui/                   # Button, Logo, AppIcon, SectionHeading
├── hooks/
│   ├── queries.ts            # hooks do React Query + query keys
│   └── useDebouncedValue.ts
├── lib/
│   ├── api.ts                # cliente HTTP tipado (ApiError)
│   ├── scope.ts              # regra de escopo: quem pode fazer o quê
│   ├── integrations.ts       # busca sem acento, filtros, agregados
│   ├── validation.ts         # validação dos payloads da API
│   ├── data/catalog.ts       # catálogo de 32 integrações
│   └── server/db.ts          # "banco" em memória + regras de negócio
└── store/consent-store.ts    # Zustand
```

Decisões principais:

- **Regras de negócio em funções puras** (`scope.ts`, `integrations.ts`, `validation.ts`, `db.ts`), testáveis sem servidor nem DOM. As rotas da API são finas: validam, chamam a regra e devolvem o status.
- **Escopo aplicado no servidor.** O front só *pede* a ação; quem decide 200 ou 403 é a API, e toda tentativa vai para a trilha de auditoria.
- **403 é resultado de domínio, não exceção.** O cliente (`lib/api.ts`) converte o 403 de `/api/actions` em `{ allowed: false }`, e a UI trata como estado normal.
- **Estado separado por natureza:** dados do servidor ficam no React Query (cache, `keepPreviousData` na busca, invalidação após mutações); estado efêmero do formulário fica no Zustand.
- **Seletores estáveis no Zustand:** os componentes selecionam só `grants` e derivam listas com `useMemo`, evitando o loop de re-render do Zustand v5 com seletores que retornam arrays novos.
- **Server Components por padrão;** `"use client"` só onde há interação (Header, painel da conta, consentimento, catálogo).

## API REST

- `GET /api/integrations?q=&category=` lista o catálogo com busca sem acento e filtro por categoria.
- `GET /api/connections` lista as conexões da conta.
- `POST /api/connections` cria uma conexão. Corpo: `{ integrationId, access, agents[], label? }`. Responde `201` ou `400`.
- `DELETE /api/connections/:id` revoga uma conexão. Responde `204` ou `404`.
- `POST /api/actions` simula a chamada de um agente. Corpo: `{ connectionId, action }`. Responde `200` (permitido), `403` (fora do escopo), `400` ou `404`.
- `GET /api/audit?limit=` devolve a trilha de auditoria (1 a 50 eventos, padrão 8).

Os dados ficam em memória (em `globalThis`, para sobreviver ao HMR) e voltam ao estado inicial quando o servidor reinicia.

## Acessibilidade (WCAG)

- Skip link "Pular para o conteúdo", landmarks semânticos e `lang="pt-BR"`
- Menu mobile com `aria-expanded`/`aria-controls`, que fecha com Esc, clique em link ou mudança de âncora
- Feedback de ações em `role="status"` / `aria-live` (busca, criação de conexões, simulações)
- Grupos de rádio com `fieldset`/`legend`; filtros com `aria-pressed`
- Foco visível (`:focus-visible`) e respeito a `prefers-reduced-motion`
- Contraste AA nos tokens de cor (ex.: `clay` ajustado para `#a3492a`)

## Requisitos da vaga × onde estão no código

- **HTML5 semântico, CSS3 (Flexbox/Grid), mobile-first**: todas as seções usam classes base para mobile e `md:`/`lg:` para telas maiores, sem scroll horizontal em 375px.
- **JavaScript ES6+ e TypeScript**: tipos de domínio em `lib/types.ts`, type guards em `scope.ts`, `ParseResult<T>` em `validation.ts`.
- **React / Next.js**: App Router, Server/Client Components, Route Handlers, `next/font`, Metadata API.
- **Consumo de API REST, estado e fluxo de dados**: `lib/api.ts` + `hooks/queries.ts`, com mutações que invalidam o cache de conexões e da auditoria.
- **Tailwind CSS**: design tokens em `globals.css` (`@theme`) e variantes de botão em `ui/Button.tsx`.
- **React Query / Zustand**: `hooks/queries.ts` e `store/consent-store.ts`.
- **Testes (Jest + RTL)**: testes unitários das regras e testes de componente com `fetch` mockado, em `**/__tests__`.
- **Performance**: home pré-renderizada como estática (~124 kB de First Load JS), busca com debounce de 250 ms, `staleTime` no cache e fontes otimizadas com `next/font`.
- **Acessibilidade**: ver seção acima.
