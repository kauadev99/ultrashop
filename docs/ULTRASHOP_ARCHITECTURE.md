# UltraShop — Diretrizes de Arquitetura v1

## Visão

UltraShop é um marketplace nacional com foco em escala, segurança, UX premium e alta conversão mobile-first.

## Stack oficial

- Frontend: Next.js App Router, React, Tailwind CSS, shadcn/ui, Framer Motion
- Backend: NestJS, PostgreSQL, Redis
- Linguagem padrão: TypeScript em todas as camadas

## Domínios obrigatórios

1. auth
2. users
3. sellers
4. products
5. orders
6. payments
7. shipping
8. reviews
9. coupons
10. analytics
11. disputes
12. notifications

## Princípios de código

- Arquitetura modular por domínio
- Componentes reutilizáveis e desacoplados
- Contratos de API tipados e versionados
- Testabilidade desde o início
- Performance by default (cache, lazy loading, SSR/ISR estratégicos)
- Segurança by default (JWT, refresh tokens rotativos, validação e rate limit)

## Estrutura base sugerida

```text
apps/
  web/
    app/
    components/
    modules/
    lib/
  api/
    src/
      modules/
        auth/
        users/
        sellers/
        products/
        orders/
        payments/
        shipping/
        reviews/
        coupons/
        analytics/
        disputes/
        notifications/
      common/
      config/
packages/
  shared/
```

## Funcionalidades estratégicas

- Autenticação OTP
- JWT + Refresh Token rotativo
- Seller panel completo
- Rastreamento de pedidos
- Split de pagamentos
- Sistema de reputação do marketplace
- Admin panel com governança e antifraude

## Design system

- Futurista, clean e premium
- Hierarquia visual forte
- Alto contraste e legibilidade
- Motion sutil orientado a UX (Framer Motion)
- Consistência total entre desktop e mobile
