# Changelog

All notable changes to the Passry project are documented here. This file serves as shared memory for all agents. Review the current state before starting any work.

## Agent Rules

- Always review `CHANGELOG.md` before starting work.
- Always create a new branch for a new issue or feature:
  - `fix/<issue_name>` for bug fixes
  - `feat/<feature_being_worked_on>` for new features

## Style

- Direct and concise. Avoid verbosity.
- Define terms clearly on first use.
- Every update must include references. Local codebase references use file-name:line-number hyperlinks to the project.

---

## [Unreleased]

### Fix: Website build & TanStack upgrade (Implemented)
- `apps/website` — Fixed build failure caused by missing `index.html` entry point. Created `apps/website/index.html` and `apps/website/src/client.tsx` using the new TanStack Start v1.170+ `StartClient` component pattern (replaces deprecated `createClient`).
- Updated all `@tanstack` packages to latest: `react-start` ^1.170.3, `react-router` ^1.172.1, `react-query` ^5.108.11, `react-query-devtools` ^5.108.11, `react-router-devtools` ^1.167.7, `router-plugin` ^1.170.3, `react-form` ^1.33.6, `react-table` ^9.3.8, `react-store` ^0.11.4, `store` ^0.11.3, `table-core` ^9.3.8, `eslint-config` ^0.5.0.
- `apps/website/src/components/data-table.tsx` — Migrated from TanStack Table v8 to v9 API: `useReactTable` → `useTable`, `getCoreRowModel` → `createCoreRowModel`, `getFilteredRowModel` → `createFilteredRowModel`, `getPaginationRowModel` → `createPaginatedRowModel`, `getSortedRowModel` → `createSortedRowModel`, `getFacetedRowModel` → `createFacetedRowModel`, `getFacetedUniqueValues` → `createFacetedUniqueValues`. Row model factories imported from `@tanstack/table-core` instead of `@tanstack/react-table`.
- `apps/website/src/server.ts` — Updated to use current `@tanstack/react-start/server` exports (`createStartHandler`, `defaultStreamHandler`, `createServerEntry`).
- `apps/website/vite.config.ts` — Configured Vite environments for SSR with dedicated `server` entry (`src/server.ts`) using `build.environments.server`.
- Typecheck: clean. Build: client + SSR both pass.

### Phase 1 — Foundation Packages + App Scaffolding (Implemented)

### Phase 3 — apps/tickets Migration (Implemented)
- `apps/tickets/src/lib/api-client.ts` — Typed fetch client → packages/core (/auth, /tickets)
- `apps/tickets/src/lib/auth-client.ts` — Auth client (session, signOut)
- `apps/tickets/src/hooks/use-events.ts` — Events hook (list, single)
- `apps/tickets/src/hooks/session.tsx` — Session hook
- Routes: `/`, `/events`, `/events/new`, `/events/$id`, `/_auth/login`, `/_auth/signup`, `/_authed/*`
- UI: consumes `@passry/ui` (Button, Input, Textarea, Label, Alert)
- Deploy: `apps/tickets/wrangler.jsonc` (D1 + R2)

### Phase 4 — apps/store CMS & Market Views (Implemented)
- `apps/store/src/cms/collections.ts` — TanStack CMS collections (markets, merchants, categories, products, variants, collections)
- `apps/store/src/cms/config.ts` — CMS config with review document state
- `apps/store/src/lib/api-client.ts` — Typed fetch client → packages/core (/store, /commerce)
- UI: consumes `@passry/ui` (Button)
- Routes: `/`, `/markets/`, `/markets/china`, `/markets/local`, `/markets/global`, `/products/`, `/products/$slug/`, `/cart`, `/checkout`
- Market separation: China (china code), Local (local code), Global (union view, no market filter)
- Deploy: `apps/store/wrangler.jsonc` (D1 + R2)

### Phase 5 — apps/store Product Catalog, Cart & Checkout (Implemented)
- Product listing page: `apps/store/src/routes/products/index.tsx` — lists products with market filter + search
- Product detail page: `apps/store/src/routes/products/$slug/index.tsx` — product details by slug
- Cart page: `apps/store/src/routes/cart.tsx` — cart view
- Checkout page: `apps/store/src/routes/checkout.tsx` — placeholder checkout (payment provider left out per requirements)
- Commerce client methods: getCart, createCart, addToCart, removeFromCart, createOrder, getOrders, getOrder

### Phase 2 — Core Backend Services & Repositories (Implemented)
- `packages/core/src/lib/db.ts` — Drizzle client factory for Cloudflare D1
- `packages/core/src/modules/auth/repository/index.ts` — AuthRepository (user, session, account CRUD)
- `packages/core/src/modules/auth/services/index.ts` — AuthService (signup, login, signout)
- `packages/core/src/modules/auth/http/routes.ts` — /auth/* routes (signup, login, signout, session)
- `packages/core/src/modules/ticket/repository/index.ts` — TicketRepository (ticket CRUD, event tickets)
- `packages/core/src/modules/ticket/services/index.ts` — TicketService (list, get, create, by-event)
- `packages/core/src/modules/ticket/http/routes.ts` — /tickets/* routes (list, get, create, by-event)
- `packages/core/src/modules/commerce/repository/index.ts` — CommerceRepository (carts, orders, items)
- `packages/core/src/modules/commerce/services/index.ts` — CommerceService (cart, order operations)
- `packages/core/src/modules/commerce/http/routes.ts` — /commerce/* routes (carts, orders)
- `packages/core/src/modules/store/repository/index.ts` — StoreRepository (markets, products, variants, collections)
- `packages/core/src/modules/store/services/index.ts` — StoreService (market/product/collection operations)
- `packages/core/src/modules/store/http/routes.ts` — /store/* routes (markets, products, variants, collections)
- Typecheck: clean for both `packages/db` and `packages/core`
- `packages/db` — shared Drizzle ORM schemas. Schema modules: auth-schema (`packages/db/src/schema/auth-schema.ts`), app-schema (`packages/db/src/schema/app-schema.ts`), store-schema (`packages/db/src/schema/store-schema.ts`), commerce-schema (`packages/db/src/schema/commerce-schema.ts`), relations. Drizzle client at `packages/db/src/client.ts` using `drizzle-orm/d1` for Cloudflare D1 compatibility. Config: `packages/db/drizzle.config.ts`. Typecheck: clean.
- `packages/core` — ElysiaJS v2 modular backend replacing `@packages/api`. Entry: `packages/core/src/index.ts`. Modules: auth (`packages/core/src/modules/auth/http/routes.ts`), ticket (`packages/core/src/modules/ticket/http/routes.ts`), store (`packages/core/src/modules/store/http/routes.ts`), commerce (`packages/core/src/modules/commerce/http/routes.ts`), cms (`packages/core/src/modules/cms/http/routes.ts`). Lib: `packages/core/src/lib/db.ts`, `packages/core/src/lib/r2.ts` (Cloudflare R2), `packages/core/src/lib/auth.ts` (Better Auth). Deploy config: `packages/core/wrangler.jsonc` with D1 + R2 bindings. Typecheck: clean.
- `packages/ui` — shared shadcn/ui component library. Config: `packages/ui/components.json`. Components: Button (`packages/ui/src/components/ui/button.tsx`), Input, Label, Textarea, Alert, Card + CardHeader/CardTitle/CardContent/CardFooter. Utils: `packages/ui/src/lib/utils.ts` (`cn`). Barrel: `packages/ui/src/index.ts`. Consumed by `apps/tickets` and `apps/store`.
- `@packages/api` sunsetted; auth, orders, server-side TanStack CMS implemented in `packages/core`.
- Uploads migrated from Tigris/S3 → Cloudflare R2 in `packages/core/src/lib/r2.ts`.
- Payment provider integrations left out (placeholder checkout only).
- `apps/tickets` — TanStack Start app scaffolded. Routes: `/`, `/events`, `/events/new`, `/events/$id`, `/_auth/*`, `/_authed/*`. Entry: `apps/tickets/src/index.ts`. Deploy: `apps/tickets/wrangler.jsonc` (D1 + R2).
- `apps/store` — TanStack Start app scaffolded with TanStack CMS integration path. Routes: `/`, `/markets/*`, `/products/*`, `/collections/*`, `/account/*`, `/_auth/*`. Entry: `apps/store/src/index.ts`. CMS collections dir: `apps/store/src/cms/`. Deploy: `apps/store/wrangler.jsonc` (D1 + R2).

## [1.0.0] - Current Baseline (pre-refactor)

### apps/passry_web
- Ticketing frontend: routes `src/routes/_authed/events.tsx`, `events.new.tsx`, `events.$id.tsx`.
- API client: `src/lib/api-client.ts` (Hono client → `@passry/api`).
- Auth client: `src/lib/auth-client.ts` (Better Auth).
- Uploads: Tigris/S3 via `packages/api/src/routes/uploads.index.ts`.
- Schema: `packages/api/src/db/schema/app-schema.ts` (organization, event, ticket, community, eventLikes); `auth-schema.ts` (user, session, account, verification, twoFactor).
- Backend: `packages/api/src/app.ts` (Hono app, routes: events, tickets, organizations, uploads, community).

### packages/api
- Hono backend, SQLite + Drizzle ORM, Better Auth server, OpenAPI/stoker routes.
- Entry: `packages/api/src/app.ts`.
- Config: `packages/api/drizzle.config.ts`.

## References

- [apps/passry_web/package.json](apps/passry_web/package.json) — app dependencies and scripts.
- [packages/api/package.json](packages/api/package.json) — API package dependencies.
- [turbo.json](turbo.json) — Turborepo pipeline config.
- [pnpm-workspace.yaml](pnpm-workspace.yaml) — pnpm workspace package globs.