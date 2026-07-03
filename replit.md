# Book Notes

A personal reading-journal blog: each post covers one finance/markets book the user has read, with a summary of key takeaways and a custom caricature illustration of a specific character or scene from the book.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/book-blog` — the blog frontend (React + Vite, no backend)
- `artifacts/book-blog/src/data/books.ts` — source of truth for all post content (title, author, dek, takeaways, caricature image import)
- `artifacts/book-blog/src/assets/books/` — generated caricature illustrations, one per book
- `artifacts/book-blog/src/pages/Home.tsx` — post list (homepage)
- `artifacts/book-blog/src/pages/Book.tsx` — single post detail page

## Architecture decisions

- The blog is intentionally static/content-only — no database, no API. New posts are added by appending to `books.ts` and generating/placing a caricature image, not through an admin UI.

## Product

A personal reading-journal blog. The homepage lists book posts as cards; each post page shows a full caricature illustration of a specific character/scene from the book, along with a summary of key takeaways. Currently seeded with 5 finance/markets books: Dark Pools, The Quants, Flash Boys, Number Go Up, and Broken Markets.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- To add a new book post: add an entry to `books.ts` (with a generated caricature image import) — no other code changes needed, the homepage and routing pick it up automatically.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
