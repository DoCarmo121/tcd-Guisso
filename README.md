# Sistema de Avaliação Atitudinal

Aplicação de leitura para acompanhamento contínuo de competências atitudinais no
ensino fundamental. Neste marco, o estudante é a entidade central e a aplicação
consulta dados fictícios persistidos no Supabase; não há criação, edição ou
exclusão de registros.

## Integrantes

- João Gabriel do Carmo Brito
- Bruno Henrique Nogueira
- Bernardo Oliveira Santos

## Stack

- Node.js 24
- Next.js 16 e React 19
- TypeScript 6 (compatível com o lint do Next.js 16.5)
- Tailwind CSS 4
- Supabase (PostgreSQL, `supabase-js` e `@supabase/ssr`)

## Pré-requisitos

- Node.js 24 e npm.
- Docker Desktop em execução para o Supabase local.
- Conta Supabase para o banco remoto e conta Vercel para publicar a aplicação.

## Executar localmente

No PowerShell, na raiz do repositório, use os executáveis `.cmd` para evitar
bloqueios da política de execução do PowerShell:

```powershell
npm.cmd install
Copy-Item .env.example .env.local
npx.cmd supabase start
```

O comando `supabase start` informa a URL da API e as chaves locais. Preencha
`NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` em
`.env.local`; use a chave pública `anon` local se ainda não houver uma chave
`publishable`. Nunca use a chave `service_role` no navegador. Em seguida,
aplique a migração e os dados de demonstração e inicie a aplicação:

```powershell
npx.cmd supabase db reset
npm.cmd run types
npm.cmd run dev
```

A aplicação fica em <http://localhost:3000/students>; o Studio local fica em
<http://localhost:54323>. A raiz `/` redireciona para `/students`.

Para validar as alterações:

```powershell
npm.cmd run lint
npm.cmd run format:check
npx.cmd tsc --noEmit
npm.cmd run build
```

## Supabase remoto

Crie um projeto no Supabase e associe-o ao repositório:

```powershell
npx.cmd supabase login
npx.cmd supabase link --project-ref <project-ref>
npx.cmd supabase db push
```

O `db push` aplica as migrações, mas não executa o seed. Para demonstrar os
estudantes no projeto remoto, execute `supabase/seeds/seed.sql` no SQL Editor do
dashboard. Use a URL e a chave publishable do projeto remoto nas variáveis de
ambiente do deploy. Nunca use nem publique a `service_role` key.

## Deploy na Vercel

Importe o repositório na Vercel, mantenha o comando de build padrão (`npm run
build`) e configure estas variáveis em Development, Preview e Production:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Faça um deploy após aplicar a migração no Supabase e popular os dados de
demonstração. Teste a listagem, abra um estudante, volte à lista e confirme que
uma indisponibilidade do Supabase mostra o estado de erro.

**URL pública da aplicação:** ainda não publicada. Preencha este link após criar
o projeto Vercel: `<URL pública da Vercel>`.

## Estrutura relevante

```text
public/uml.png                              Diagrama de classes UML
public/der.png                              Diagrama entidade-relacionamento
src/app/layout.tsx                          Layout raiz, fontes e script anti-FOUC
src/app/page.tsx                            Redirecionamento de / para /students
src/app/not-found.tsx                       Página 404 personalizada
src/app/globals.css                         Tokens e temas claro/escuro
src/app/students/layout.tsx                 Cabeçalho e layout das rotas de estudantes
src/app/students/page.tsx                   Listagem Server Component
src/app/students/loading.tsx                Estado de carregamento da listagem
src/app/students/error.tsx                  Estado de erro e ação de nova tentativa
src/app/students/[studentId]/page.tsx       Detalhes Server Component
src/components/students/student-card.tsx    Cartão de estudante e link de detalhe
src/components/theme/theme-provider.tsx     Estado compartilhado do tema
src/components/theme/theme-toggle.tsx       Alternância acessível do tema
src/components/ui/button.tsx                Botão com variantes CVA
src/components/ui/text-field.tsx            Campo de texto com variantes CVA
src/lib/data/index.ts                       Consultas e mapeamento da camada de dados
src/lib/supabase/client.ts                  Cliente Supabase de navegador
src/lib/supabase/server.ts                  Cliente Supabase de servidor e cookies
src/lib/utils/cn.ts                         Composição de classes com Tailwind Merge
src/types/domain.ts                         Tipos do domínio da aplicação
src/types/database.types.ts                 Tipos do schema Supabase
supabase/config.toml                        Configuração do Supabase local
supabase/migrations/                        Migrações versionadas
supabase/seeds/seed.sql                     Quinze estudantes fictícios
.env.example                                Modelo das variáveis de ambiente
```

## Decisões de modelagem e interface

- A tabela `students` mantém `id` UUID, `classroom_id`, `name`, `registration`,
  `status`, `birth_date` e timestamps. O UUID fornece um identificador estável;
  `classroom_id` preserva o vínculo do domínio sem criar outras tabelas neste
  marco.
- `registration` é `UNIQUE` para impedir matrículas duplicadas. `status` tem
  `CHECK` limitado a `active`, `inactive` e `transferred`; o nome também tem
  validação de comprimento.
- A migração não habilita RLS, conforme o escopo didático desta etapa. As roles
  `anon` e `authenticated` recebem apenas permissão SQL de leitura; os dados
  são fictícios e não contêm informações de estudantes reais.
- O layout usa tokens CSS em `@theme inline`, breakpoints responsivos do
  Tailwind e os temas claro/escuro. A escolha persiste no navegador, e o script
  no `<head>` aplica o tema antes da hidratação.
- TypeScript 6 foi escolhido porque a configuração do Next.js 16.5 não oferece
  suporte ao TypeScript 7 usado inicialmente no projeto.
- As páginas de listagem e detalhe são Server Components. Falhas do Supabase
  são propagadas para `error.tsx`; IDs sem registro são tratados com `notFound`.

## Limitações conhecidas

Dados fictícios, sem autenticação, sem RLS e operações apenas de leitura. As
rotas e a integração estão prontas, mas a URL pública da Vercel, as variáveis
remotas e a aplicação das migrações/seed no projeto remoto dependem de contas e
credenciais externas ainda não configuradas neste repositório.
