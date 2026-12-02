# Sistema de Avaliação Atitudinal

Aplicação web de leitura para acompanhamento contínuo de competências atitudinais no ensino fundamental. O escopo modelado pela equipe adota o **registro contínuo por ocorrência** tendo o **estudante** (`Student`) como eixo central: neste marco, a aplicação evoluiu da camada mock para persistência real em PostgreSQL/Supabase com leitura via Server Components no App Router e estilização baseada em tokens.

## Integrantes

- João Gabriel do Carmo Brito
- Bruno Henrique Nogueira
- Bernardo Oliveira Santos

## Stack

- **Node.js:** `24.x` LTS
- **Next.js:** `16.5.0` (App Router + Turbopack + Cache Components) e **React** `19.3.0`
- **TypeScript:** `6.0.3` (modo estrito — compatível com o lint do Next.js `16.5`)
- **Tailwind CSS:** `4.x` (CSS-first com `@theme inline`, `clsx`, `tailwind-merge` e `class-variance-authority`)
- **Supabase:** PostgreSQL 17, `@supabase/supabase-js`, `@supabase/ssr` e Supabase CLI (`supabase`)

## Pré-requisitos

- **Node.js 24 LTS** e **npm 11+**
- **Docker** em execução (para o stack local do Supabase via CLI)
- Conta no **Supabase** (para o banco remoto) e conta na **Vercel** (para o deploy)

## Executar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Criar arquivo de variáveis de ambiente local
cp .env.example .env.local

# 3. Subir o stack local do Supabase (PostgreSQL, Studio e API)
npx supabase start
```

O comando `npx supabase start` exibe a URL local da API (`http://127.0.0.1:54321`) e as chaves locais. Preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` no arquivo `.env.local` (caso a CLI local exiba apenas `anon key`, utilize-a em `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` localmente). Nunca exponha ou versione a chave `service_role`.

Em seguida, aplique a migração + seed, regenere os tipos e inicie o servidor:

```bash
# 4. Recriar banco local, aplicar migrações e popular o seed
npx supabase db reset

# 5. Gerar tipos TypeScript a partir do schema local
npm run types

# 6. Iniciar a aplicação em desenvolvimento
npm run dev
```

_(Observação para Windows PowerShell: utilize `Copy-Item .env.example .env.local` e, se a política de execução bloquear scripts, prefixe com `.cmd`, como `npm.cmd` e `npx.cmd`.)_

Endpoints locais:

- Aplicação (`/` redireciona para `/students`): [http://localhost:3000/students](http://localhost:3000/students)
- Supabase Studio local: [http://localhost:54323](http://localhost:54323)

### Validação técnica

```bash
npx tsc --noEmit
npm run lint
npm run format:check
npm run build
```

## Supabase remoto e Deploy na Vercel

### 1. Banco remoto (Supabase)

```bash
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase db push
```

Como o `supabase db push` aplica apenas as migrações (e não o seed), execute o conteúdo de `supabase/seeds/seed.sql` no **SQL Editor** do painel do Supabase remoto para popular os 15 estudantes fictícios.

### 2. Deploy na Vercel

1. Importe o repositório na **Vercel** (conectado à branch `main`, com comando de build padrão `npm run build`).
2. Em **Settings → Environment Variables**, configure para **Development**, **Preview** e **Production** os valores do projeto Supabase **remoto**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
3. Execute o deploy e valide a URL pública: listagem de estudantes, navegação para o detalhe, retorno para a listagem, página 404 personalizada (`/students/id-invalido` e rotas inexistentes), alternância de tema e responsividade.

**URL pública da aplicação:** `<URL pública da Vercel>` _(preencher após concluir o deploy na Vercel)_

## Estrutura relevante

```text
public/
├── uml.png                                 # Diagrama de classes UML (2061x2612 px)
└── der.png                                 # Diagrama entidade-relacionamento DER (3217x1414 px)
src/
├── app/
│   ├── globals.css                         # Design tokens OKLCH (@theme inline) e temas claro/escuro
│   ├── layout.tsx                          # Layout raiz, fontes Geist, script anti-FOUC e ThemeProvider
│   ├── not-found.tsx                       # Página 404 personalizada
│   ├── page.tsx                            # Redirecionamento de / para /students
│   ├── lab/
│   │   └── students/
│   │       └── page.tsx                    # Redirecionamento legado de /lab/students para /students
│   └── students/
│       ├── error.tsx                       # Error boundary (role="alert" + botão Tentar novamente)
│       ├── layout.tsx                      # Layout compartilhado de /students com cabeçalho e ThemeToggle
│       ├── loading.tsx                     # Estado de carregamento (skeleton) da listagem
│       ├── page.tsx                        # Listagem de estudantes (Server Component)
│       └── [studentId]/
│           ├── layout.tsx                  # Layout do detalhe com link de retorno para /students
│           ├── loading.tsx                 # Estado de carregamento (skeleton) do detalhe
│           └── page.tsx                    # Detalhes do estudante (Server Component)
├── components/
│   ├── students/
│   │   └── student-card.tsx                # Cartão de estudante com link acessível para /students/[id]
│   ├── theme/
│   │   ├── theme-provider.tsx              # Contexto de tema sincronizado com data-theme e localStorage
│   │   └── theme-toggle.tsx                # Botão acessível de alternância claro/escuro
│   └── ui/
│       ├── button.tsx                      # Botão com variantes tipadas via CVA (primary/secondary/ghost)
│       └── text-field.tsx                  # Campo de texto com variantes tipadas via CVA
├── lib/
│   ├── data/
│   │   └── index.ts                        # Consultas listStudents e getStudent no servidor
│   ├── supabase/
│   │   ├── client.ts                       # Cliente Supabase de navegador (@supabase/ssr)
│   │   └── server.ts                       # Cliente Supabase de servidor com cookies() e server-only
│   └── utils/
│       └── cn.ts                           # Composição de classes com clsx + tailwind-merge
└── types/
    ├── database.types.ts                   # Tipos gerados automaticamente do schema Supabase
    └── domain.ts                           # Tipos de domínio da aplicação e ActionResult<T>
supabase/
├── config.toml                             # Configuração do stack local Supabase
├── migrations/
│   └── 20261202180000_initial_schema.sql   # Schema inicial (pgcrypto + tabela students + índices)
└── seeds/
    └── seed.sql                            # 15 estudantes fictícios cobrindo os 3 status
.env.example                                # Modelo de variáveis de ambiente públicas
```

## Diagramas de domínio e banco (Marco 1)

### Diagrama de Classes (UML)

![Diagrama de Classes (UML)](./public/uml.png)

### Diagrama Entidade-Relacionamento (DER)

![Diagrama Entidade-Relacionamento (DER)](./public/der.png)

## Decisões de modelagem e arquitetura

- **Tabela `students`:** possui `id` (`uuid`, `DEFAULT gen_random_uuid()` com extensão `pgcrypto`), `classroom_id` (`uuid not null`), `name` (`text not null`), `registration` (`text not null`), `status` (`text not null default 'active'`), `birth_date` (`date`), `created_at` e `updated_at` (`timestamptz not null default now()`). O `UUID` evita expor sequência de criação em URLs e `classroom_id` preserva o vínculo do domínio sem criar tabelas extras neste marco.
- **Restrições e índices:** `registration` é `UNIQUE` para impedir matrículas duplicadas; `status` possui `CHECK (status in ('active', 'inactive', 'transferred'))`; `name` possui `CHECK (char_length(trim(name)) between 1 and 120)`; e há índices em `classroom_id` e `status`.
- **Sem RLS neste marco:** a migração concede apenas `SELECT` para `anon` e `authenticated`, mantendo RLS desabilitado intencionalmente conforme o escopo didático de leitura pública com dados fictícios (RLS e autenticação entram nos Capítulos 10 e 11).
- **Server Components e tratamento de erros:** `StudentsPage` e `StudentDetailPage` buscam dados no servidor via `src/lib/data/index.ts`. Falhas de rede/banco propagam para `src/app/students/error.tsx`; IDs ausentes ou não-UUID em `getStudent()` retornam `null` e acionam `notFound()` (`src/app/not-found.tsx`).
- **TypeScript 6:** adotado (`^6.0.3`) por compatibilidade com o `eslint-config-next` do Next.js `16.5.0`.

## Decisões de design e estilização

- **Paleta e design tokens:** todas as cores, raios (`--radius-card: 1rem`, `--radius-control: 0.75rem`) e espaçamentos (`--spacing-page: clamp(1rem, 3vw, 2rem)`) vivem em `src/app/globals.css` no bloco `@theme inline` em espaço de cor **OKLCH**, sem cores literais ou valores mágicos no JSX. Os badges de status (`Ativo`, `Inativo`, `Transferido`) usam pares semânticos (`--success-*`, `--neutral-*`, `--warning-*`) com contraste adequado em ambos os temas.
- **Tema claro/escuro com anti-FOUC:** `src/app/layout.tsx` injeta um `<script>` síncrono no `<head>` que lê `localStorage.getItem("theme")` (ou `prefers-color-scheme`) e define `data-theme` em `<html>` antes da primeira pintura. `ThemeProvider` e `ThemeToggle` sincronizam a alternância sem flicker.
- **Acessibilidade e foco visível:** componentes interativos (`Button`, `TextField`, `ThemeToggle`, `StudentCard` e links de navegação) utilizam `focus-visible:ring-2 focus-visible:ring-primary`, além de `role="status"` nos skeletons/estado vazio e `role="alert"` no error boundary.
- **Breakpoints responsivos:**
  - **Mobile (`375 px`):** layout em coluna única (`grid-cols-1`), padding fluido `--spacing-page` e blocos empilhados.
  - **Tablet (`768 px`, `sm:` / `md:`):** grade de 2 colunas na listagem (`sm:grid-cols-2`), `<dl>` em 2 colunas nos detalhes (`md:grid-cols-2`) e cabeçalho horizontal com espaçamento ampliado (`md:gap-6`).
  - **Desktop (`1280 px`, `lg:`):** grade de 3 colunas na listagem (`lg:grid-cols-3`) contida em `max-w-6xl` (`max-w-4xl` na tela de detalhes).

## Limitações conhecidas

- **Dados fictícios, sem autenticação, sem RLS e operações apenas de leitura** (criação, edição, exclusão e demais entidades do UML/DER ficam para os próximos marcos).
- A URL pública na Vercel e a vinculação/seed do projeto Supabase remoto ainda dependem da publicação nas contas externas da equipe.
