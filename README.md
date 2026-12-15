# Takehome BTG

Monorepo utilizando PNPM workspace com **NestJS** (DDD + Prisma + Vitest) e **Next.js** (App Router), compartilhando contratos Zod em `@takehome-btg/schema`.

## Requisitos

- Node.js 20+
- pnpm 11+

## Como rodar

Na raiz do repositório:

```bash
cp apps/server/.env.example apps/server/.env  &&# primeira vez
pnpm install &&
pnpm rebuild better-sqlite3 &&
pnpm db:migrate &&
pnpm db:seed &&
pnpm dev  # Roda o BE e FE
```

Isso compila o package `schema`, gera o **Prisma Client** (`postinstall` do server), sobe o **API** em `http://localhost:3001` e o **frontend** em `http://localhost:3000`.

Scripts úteis:

```bash
pnpm dev:server   # só Nest (watch)
pnpm dev:fe       # só Next
```

### Banco (SQLite)

O Prisma usa SQLite em `apps/server/src/modules/reservations/infra/database/prisma/btg.db` por padrão.

Migrations (a partir de `apps/server/src/modules/reservations/infra/database`):

```bash
pnpm db:migrate
# ou, no diretório do Prisma:
# cd apps/server/src/modules/reservations/infra/database && npx prisma migrate deploy --config prisma.config.ts
```

### Seed (dados de demonstração)

**Comando oficial (Prisma):**

```bash
pnpm db:seed
```

Roda `prisma/seed.ts` (via `tsx`): cria os **3 usuários** se a tabela `users` estiver vazia, faz **upsert** dos **6 slots** e de **5 reservas** (uma por status). Usa o mesmo `ScryptPasswordHasher` da API.

Na subida do Nest (`pnpm dev` / `pnpm dev:server`), `AuthSeedService` e `ReservationSeedService` chamam a mesma lógica (`database-seed.ts`) — útil em dev sem rodar o CLI.

**Primeira vez (migrate + seed):**

```bash
pnpm install
cp apps/server/.env.example apps/server/.env
pnpm db:migrate
pnpm db:seed
pnpm dev
```

O `pnpm install` roda `prisma generate` no server. Se o SQLite nativo falhar: `pnpm rebuild better-sqlite3` (na raiz).

**Banco limpo:**

```bash
rm -f apps/server/src/modules/reservations/infra/database/prisma/btg.db
pnpm db:migrate
pnpm db:seed
```

Dados e senhas: seção [Credenciais de teste](#credenciais-de-teste-seed) abaixo. Código: `infra/seed/seed-data.ts`.

## Variáveis de ambiente

| Variável         | Onde         | Padrão                  | Descrição                       |
| ---------------- | ------------ | ----------------------- | ------------------------------- |
| `PORT`           | server       | `3001`                  | Porta da API Nest               |
| `JWT_SECRET`     | server       | `dev-secret-change-me`  | Assinatura do access token      |
| `JWT_EXPIRES_IN` | server       | `1d`                    | Expiração do JWT                |
| `DATABASE_URL`   | server       | arquivo `btg.db` local  | `file:./path/to.db` para SQLite |
| `API_URL`        | fe (SSR/BFF) | `http://localhost:3001` | URL do Nest lida só no servidor |

Opcional no FE: `API_URL` no `.env.local` de `apps/fe` se a API não estiver na 3001.

## Credenciais de teste (seed)

| Role   | Email            | Senha       |
| ------ | ---------------- | ----------- |
| ADMIN  | `admin@btg.com`  | `admin123`  |
| AGENT  | `agent@btg.com`  | `agent123`  |
| VIEWER | `viewer@btg.com` | `viewer123` |

## API e documentação

- Base: `http://localhost:3001`
- **Swagger UI:** `http://localhost:3001/docs`
- Login: `POST /auth/login` → JWT com `roles` no payload

### Divergência em relação ao PDF do teste

- Ações de reserva usam **`POST`** (`/reservations/:id/confirm`, `/check-in`, `/cancel`, `/complete`) em vez de `PATCH`/`DELETE` único — mesmo semântica, contrato ligeiramente diferente.
- Erros de domínio usam `Result` + `AppError` em vez de `Either` — equivalente na prática.

## Testes

```bash
pnpm test
# ou
pnpm --filter @takehome-btg/server test
```

Cobertura principal:

- **Unitários:** entidade `Reservation`, use cases (`Create`, `Confirm`), `RolesGuard`
- **Integração:** `POST /reservations` com SQLite temporário (controller → use case → Prisma)

Não há suite E2E de browser (o enunciado não exige).

## Decisões técnicas

### Monorepo + `@takehome-btg/schema`

Um único Zod para body/query no Nest e validação no client, evitando drift entre FE e BE.

### Autenticação no frontend (BFF)

O browser chama apenas **`/api/*` no Next** (mesma origem). O JWT fica em cookie **`httpOnly`** (`btg_access_token`); o JavaScript do client não lê o token.

- Rotas `app/api/auth/login|logout|session` definem ou limpam o cookie.
- `app/api/[...path]` faz proxy para o Nest e injeta `Authorization: Bearer`.
- **SSR** (`server-data.ts`) chama o Nest diretamente com o cookie — sem CORS no browser para a API.

**Motivo:** menos superfície de XSS no token e sem `enableCors` no Nest para o fluxo normal.

### Proteção de rotas no Next

- **`middleware.ts`:** redireciona `/reservations/*` sem cookie para `/login` (com `callbackUrl`).
- **`(app)/layout`:** `requireServerSession()` garante sessão válida no SSR (defesa em profundidade).

### Paginação

Listagem usa **página fixa** (`page=1`, `perPage=20`) sem UI de “próxima página” — suficiente para o volume do take-home; com mais tempo: query `page` na URL + controles.

### Domain event `ReservationConfirmed`

Ao confirmar, o use case publica `ReservationConfirmedEvent` via porta `DomainEventPublisher`; a implementação atual só **loga** (Nest `Logger`) — atende o requisito de estrutura do enunciado.

## O que faria com mais tempo

- Adicionaria algo como Tanstack React Query para caching das requisições e melhor manuseio de chamadas
- Validação mais robusta de slot (mínimo meia hora de antecedência, por exemplo)
- Slot com duração: e.g. um passageiro pode entrar às 14:00 e sair as 14:30, o próximo slot disponível seria só as 14:30
- Melhorias na estilização para uma melhor UX
- Constraint único / transação para **race** em conflito de slot (hoje há check + comentário no repositório).
- Testes de integração para confirm/cancel e mais use cases.
- Paginação visível na UI e filtro por **status** já exposto na API (FE já filtra).
- `loading.tsx` / `error.tsx` por segmento no App Router.

## Estrutura (backend)

```
apps/server/src/modules/reservations/
  domain/          # entidades, use cases, erros, ports
  infra/           # Prisma, seed, event publisher
  interfaces/http/ # controllers + presenters
```
