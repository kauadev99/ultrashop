# UltraShop

Marketplace profissional inspirado em Mercado Livre, Shopee e Amazon, com identidade visual premium e arquitetura moderna.

## Stack

- Frontend: Next.js (App Router), React, Tailwind CSS, shadcn/ui, Framer Motion
- Backend: NestJS, PostgreSQL, Redis
- Linguagem: TypeScript end-to-end

## Estrutura

```text
apps/
  web/              # Frontend marketplace
  api/              # Backend NestJS modular
docs/
  ULTRASHOP_ARCHITECTURE.md
packages/
  shared/           # Tipos, contratos e utilitários compartilhados
```

## Módulos de domínio (backend)

- auth
- users
- sellers
- products
- orders
- payments
- shipping
- reviews
- coupons
- analytics
- disputes
- notifications

## Scripts principais

```bash
pnpm dev
pnpm dev:web
pnpm dev:api
pnpm build
```

## Princípios

- Arquitetura modular e escalável
- Código limpo, organizado e reutilizável
- Performance e segurança por padrão
- UX premium, responsiva e mobile-first
