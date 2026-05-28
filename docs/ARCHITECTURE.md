# Imperio Store — Documento de Arquitetura

> Plataforma SaaS de dropshipping profissional.  
> Versão: 1.0 | Idioma: Português do Brasil

---

## Índice

1. [Visão Macro da Arquitetura](#1-visão-macro-da-arquitetura)
2. [Organização do Repositório e Estrutura de Pastas](#2-organização-do-repositório-e-estrutura-de-pastas)
3. [Fluxo Ponta a Ponta do Sistema](#3-fluxo-ponta-a-ponta-do-sistema)
4. [Modelagem do MongoDB](#4-modelagem-do-mongodb)
5. [APIs REST por Domínio](#5-apis-rest-por-domínio)
6. [Estratégia Multi-Tenant](#6-estratégia-multi-tenant)
7. [Autenticação e Autorização](#7-autenticação-e-autorização)
8. [Pagamentos, Taxas, Comissões e Repasses](#8-pagamentos-taxas-comissões-e-repasses)
9. [Estrutura SaaS, Planos e Billing](#9-estrutura-saas-planos-e-billing)
10. [Estrutura dos Painéis e Experiência do Produto](#10-estrutura-dos-painéis-e-experiência-do-produto)
11. [Escalabilidade e Performance](#11-escalabilidade-e-performance)
12. [Segurança, Conformidade e Auditoria](#12-segurança-conformidade-e-auditoria)
13. [Deploy Profissional e Operação](#13-deploy-profissional-e-operação)

---

## 1. Visão Macro da Arquitetura

### 1.1 Contexto do Negócio

A **Imperio Store** é uma plataforma SaaS que permite empreendedores criarem lojas de dropshipping completas. O modelo de receita combina mensalidades de planos, taxas por transação, comissões sobre vendas e serviços adicionais. A plataforma centraliza catálogo, pedidos, pagamentos, logística e gestão — semelhante à junção de Shopify, Nuvemshop, Amazon Marketplace e CJdropshipping em um único produto nacional.

### 1.2 Atores do Ecossistema

| Ator | Descrição |
|------|-----------|
| **Super Admin** | Equipe interna da Imperio Store. Gerencia plataforma, tenants, billing, monitoramento |
| **Admin Plataforma** | Operadores internos com acesso restrito a módulos específicos |
| **Lojista** | Empreendedor que cria e gerencia sua loja dentro da plataforma |
| **Staff da Loja** | Colaboradores convidados pelo lojista com permissões limitadas |
| **Cliente Final** | Consumidor que compra produtos nas lojas hospedadas |
| **Fornecedores** | Fornecedores de dropshipping integrados via importação |
| **Gateways de Pagamento** | Mercado Pago, Pagar.me, Asaas, Stripe |
| **Transportadoras** | Correios, Melhor Envio, transportadoras privadas |

### 1.3 Macrodomínios do Sistema

```mermaid
graph TB
    subgraph Plataforma["Imperio Store - Plataforma SaaS"]
        direction TB
        IDENT["Identidade e Tenancy"]
        CATALOG["Catálogo e Importação"]
        CART["Carrinho e Checkout"]
        ORDERS["Pedidos e Fulfillment"]
        PAY["Pagamentos e Billing"]
        NOTIFY["Notificações"]
        MEDIA["Mídia e Storage"]
        ANALYTICS["Analytics e Relatórios"]
    end

    subgraph Canais["Canais / Portais"]
        STORE["Storefront Público"]
        MERCHANT["Painel do Lojista"]
        ADMIN["Painel Super Admin"]
    end

    subgraph Externos["Integrações Externas"]
        GW["Gateways de Pagamento"]
        SHIP["Transportadoras"]
        SUPPLIERS["Fornecedores"]
        EMAIL["E-mail/SMS/Push"]
        CDN_EXT["CDN / S3"]
    end

    Canais --> Plataforma
    Plataforma --> Externos
```

### 1.4 Princípios Arquiteturais

1. **Multi-tenancy first** — toda entidade de negócio nasce com consciência de tenant.
2. **Separação de responsabilidades** — domínios isolados em módulos com interfaces claras.
3. **Evolução incremental** — arquitetura que começa monolítica modular e pode ser extraída.
4. **Segurança por design** — autenticação, autorização e isolamento como requisitos não-negociáveis.
5. **Observabilidade nativa** — logs estruturados, métricas e rastreamento desde o dia um.
6. **Compatibilidade operacional** — funcionar em Ubuntu + PM2 + Docker + Pterodactyl.

### 1.5 Stack Obrigatória

| Camada | Tecnologia | Justificativa |
|--------|-----------|---------------|
| Frontend | Next.js + React + TailwindCSS | SSR/SSG para SEO do storefront, componentes reativos, estilização produtiva |
| Backend | Node.js + Express | Ecossistema vasto, performance I/O, compatível com PM2 e Docker |
| Banco | MongoDB | Flexibilidade de schema, escalabilidade horizontal, adequado para catálogo variável |
| Auth | JWT + bcrypt | Stateless para escalabilidade, bcrypt para hash seguro de senhas |
| Cache/Fila | Redis + BullMQ | Cache de alta performance, filas confiáveis com retry e dashboard |
| Deploy | Docker + PM2 + Ubuntu + Pterodactyl | Containerização, gerenciamento de processos, compatibilidade com painéis de hospedagem |

### 1.6 Decisões Arquiteturais Centrais

| Decisão | Escolha | Justificativa |
|---------|---------|---------------|
| Organização de código | Monorepo | Compartilhamento de tipos, UI kit, validações; padronização de CI/CD |
| Multi-tenancy | Shared DB + `tenantId` | Coerente com MongoDB (sem RLS nativo), menor custo operacional, analytics globais facilitados |
| Deploy em produção | Evolução em fases | Evita over-engineering inicial; cresce conforme demanda real |
| Pagamentos | Brasil-first + multi-gateway | Aderência ao mercado local (PIX, boleto); abstração para expansão futura |
| Arquitetura inicial | Monolito modular | Simplicidade operacional; extração para microservices sob demanda futura |

### 1.7 Diagrama de Contexto (C4 Level 1)

```mermaid
graph LR
    CF["Cliente Final"] -->|Navega e compra| SF["Storefront"]
    LJ["Lojista"] -->|Gerencia loja| PM["Painel Merchant"]
    SA["Super Admin"] -->|Administra plataforma| PA["Painel Admin"]

    SF --> API["API Imperio Store"]
    PM --> API
    PA --> API

    API --> MDB["MongoDB"]
    API --> RDS["Redis"]
    API --> S3["Storage S3"]
    API --> GW["Gateways Pagamento"]
    API --> SHIP["Transportadoras"]
    API --> MAIL["Serviço de E-mail"]
```

---

## 2. Organização do Repositório e Estrutura de Pastas

### 2.1 Justificativa do Monorepo

**Por que monorepo:**
- Tipos TypeScript compartilhados entre frontend e backend eliminam drift de contratos.
- Design system (`packages/ui`) reutilizado por storefront, merchant e admin sem publicação separada.
- CI/CD unificado com cache inteligente (Turborepo).
- Refactoring cruzado com segurança — renomear um campo propaga compilação em todos os apps.
- Onboarding simplificado para novos desenvolvedores.

**Por que NÃO polirepo neste estágio:**
- Overhead de versionamento entre repos para equipe pequena/média.
- Dificuldade de manter contratos sincronizados.
- Deploy independente ainda não é necessidade real.

**Critério futuro de extração:** quando um módulo possuir time dedicado com 3+ devs E throughput de deploy independente justificável.

### 2.2 Estrutura Completa de Pastas

```
imperio-store/
├── apps/
│   ├── web-storefront/          # Next.js — vitrine pública das lojas
│   │   ├── src/
│   │   │   ├── app/             # App Router (Next.js 14+)
│   │   │   ├── components/      # Componentes do storefront
│   │   │   ├── hooks/           # Hooks customizados
│   │   │   ├── lib/             # Utilitários do app
│   │   │   ├── styles/          # Estilos globais e Tailwind
│   │   │   └── types/           # Tipos locais
│   │   ├── public/              # Assets estáticos
│   │   ├── next.config.js
│   │   ├── tailwind.config.js
│   │   └── package.json
│   │
│   ├── web-merchant/            # Next.js — painel do lojista
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── lib/
│   │   │   ├── modules/         # Módulos por domínio (produtos, pedidos, etc.)
│   │   │   └── types/
│   │   └── package.json
│   │
│   ├── web-admin/               # Next.js — painel super admin
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── modules/
│   │   │   └── types/
│   │   └── package.json
│   │
│   └── api/                     # Node.js + Express — backend central
│       ├── src/
│       │   ├── config/          # Configurações, env, constantes
│       │   ├── middleware/      # Auth, tenant resolver, rate limit, error handler
│       │   ├── modules/         # Módulos por domínio
│       │   │   ├── auth/
│       │   │   ├── tenants/
│       │   │   ├── stores/
│       │   │   ├── products/
│       │   │   ├── categories/
│       │   │   ├── imports/
│       │   │   ├── customers/
│       │   │   ├── carts/
│       │   │   ├── orders/
│       │   │   ├── payments/
│       │   │   ├── subscriptions/
│       │   │   ├── billing/
│       │   │   ├── shipping/
│       │   │   ├── notifications/
│       │   │   ├── media/
│       │   │   ├── analytics/
│       │   │   └── admin/
│       │   ├── shared/          # Helpers, validators, error classes
│       │   ├── jobs/            # Workers BullMQ
│       │   ├── integrations/    # Adapters de gateways, transportadoras
│       │   │   ├── payment/
│       │   │   ├── shipping/
│       │   │   └── suppliers/
│       │   ├── database/        # Conexão MongoDB, modelos, seeds
│       │   └── server.ts        # Bootstrap do Express
│       ├── ecosystem.config.js  # PM2
│       ├── Dockerfile
│       └── package.json
│
├── packages/
│   ├── ui/                      # Componentes compartilhados (React + Tailwind)
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── primitives/
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── types/                   # Tipos TypeScript compartilhados
│   │   ├── src/
│   │   │   ├── models/          # Interfaces de entidades
│   │   │   ├── api/             # Contratos de request/response
│   │   │   ├── enums/
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── config/                  # Configs compartilhadas (ESLint, TSConfig, Tailwind base)
│   │   ├── eslint/
│   │   ├── typescript/
│   │   └── tailwind/
│   │
│   └── utils/                   # Funções utilitárias puras
│       ├── src/
│       │   ├── formatters/
│       │   ├── validators/
│       │   ├── constants/
│       │   └── index.ts
│       └── package.json
│
├── infra/
│   ├── docker/
│   │   ├── docker-compose.dev.yml
│   │   ├── docker-compose.prod.yml
│   │   ├── Dockerfile.api
│   │   ├── Dockerfile.storefront
│   │   ├── Dockerfile.merchant
│   │   └── Dockerfile.admin
│   ├── nginx/
│   │   └── nginx.conf
│   ├── pterodactyl/
│   │   └── egg-imperio-store.json
│   ├── scripts/
│   │   ├── backup-mongo.sh
│   │   ├── deploy.sh
│   │   └── seed.sh
│   └── monitoring/
│       └── prometheus.yml
│
├── docs/
│   └── ARCHITECTURE.md
│
├── turbo.json                   # Turborepo config
├── pnpm-workspace.yaml
├── package.json                 # Root
├── .env.example
├── .gitignore
└── README.md
```

### 2.3 Mapa de Dependências

```mermaid
graph TD
    subgraph Apps
        WS["web-storefront"]
        WM["web-merchant"]
        WA["web-admin"]
        API["api"]
    end

    subgraph Packages
        UI["packages/ui"]
        TYPES["packages/types"]
        CONFIG["packages/config"]
        UTILS["packages/utils"]
    end

    WS --> UI
    WS --> TYPES
    WS --> UTILS
    WS --> CONFIG

    WM --> UI
    WM --> TYPES
    WM --> UTILS
    WM --> CONFIG

    WA --> UI
    WA --> TYPES
    WA --> UTILS
    WA --> CONFIG

    API --> TYPES
    API --> UTILS
    API --> CONFIG
```

### 2.4 Convenções

| Aspecto | Convenção |
|---------|-----------|
| Gerenciador de pacotes | pnpm (workspaces) |
| Build system | Turborepo |
| Linguagem | TypeScript em todos os apps e packages |
| Estilo de código | ESLint + Prettier (configs em `packages/config`) |
| Nomenclatura de módulos (API) | kebab-case para pastas, camelCase para arquivos internos |
| Nomenclatura de componentes (Frontend) | PascalCase para componentes, camelCase para hooks |
| Variáveis de ambiente | `.env.local` (dev), injetadas via Docker/PM2 (prod) |

---

## 3. Fluxo Ponta a Ponta do Sistema

### 3.1 Fluxo de Onboarding do Lojista

```mermaid
sequenceDiagram
    participant LJ as Lojista
    participant SF as Plataforma (Frontend)
    participant API as API
    participant DB as MongoDB
    participant PAY as Gateway
    participant MAIL as E-mail

    LJ->>SF: Acessa página de cadastro
    SF->>API: POST /auth/register
    API->>DB: Cria documento em platform_users
    API->>MAIL: Envia e-mail de verificação
    API-->>SF: Retorna token temporário

    LJ->>SF: Confirma e-mail
    SF->>API: POST /auth/verify-email
    API->>DB: Marca e-mail como verificado

    LJ->>SF: Seleciona plano (ou inicia trial)
    SF->>API: POST /subscriptions/create
    API->>PAY: Cria assinatura no gateway
    PAY-->>API: Confirma assinatura
    API->>DB: Cria tenant + subscription + store

    API->>DB: Provisiona configurações padrão da loja
    API->>MAIL: E-mail de boas-vindas com próximos passos
    API-->>SF: Redireciona ao painel do lojista
```

### 3.2 Fluxo de Importação e Venda

```mermaid
sequenceDiagram
    participant LJ as Lojista
    participant PM as Painel Merchant
    participant API as API
    participant DB as MongoDB
    participant S3 as Storage
    participant CF as Cliente Final
    participant STORE as Storefront

    LJ->>PM: Importa produto (URL/CSV/manual)
    PM->>API: POST /products/import
    API->>DB: Cria job de importação
    API->>API: Worker processa importação
    API->>S3: Upload de imagens
    API->>DB: Cria product + variants + media
    API-->>PM: Produto importado com sucesso

    LJ->>PM: Publica produto na loja
    PM->>API: PATCH /products/:id (status=published)
    API->>DB: Atualiza status

    CF->>STORE: Navega na loja do lojista
    STORE->>API: GET /storefront/:slug/products
    API->>DB: Consulta produtos publicados do tenant
    API-->>STORE: Lista de produtos

    CF->>STORE: Adiciona ao carrinho
    STORE->>API: POST /carts/items
    CF->>STORE: Finaliza compra
    STORE->>API: POST /checkout
```

### 3.3 Fluxo de Pagamento com Split e Repasse

```mermaid
sequenceDiagram
    participant CF as Cliente Final
    participant API as API
    participant GW as Gateway de Pagamento
    participant DB as MongoDB
    participant QUEUE as Fila (BullMQ)
    participant LJ as Lojista

    CF->>API: POST /checkout/pay
    API->>API: Calcula valor total + taxas + comissão
    API->>GW: Cria transação com split
    GW-->>API: Webhook — pagamento aprovado

    API->>DB: Atualiza order.status = paid
    API->>DB: Registra payment_transaction
    API->>DB: Registra comissão da plataforma
    API->>QUEUE: Enfileira job de notificação
    API->>QUEUE: Enfileira job de fulfillment

    Note over API,DB: Ciclo de repasse (configurável)
    API->>DB: Calcula saldo disponível do lojista
    API->>GW: Solicita repasse/transfer
    GW-->>API: Confirma repasse
    API->>DB: Registra payout
    API-->>LJ: Notifica repasse realizado
```

### 3.4 Tabela de Etapas Operacionais

| Etapa | Serviço Responsável | Dados Envolvidos |
|-------|--------------------|--------------------|
| Cadastro do lojista | Auth Module | platform_users, verification_token |
| Verificação de e-mail | Auth Module | platform_users.emailVerified |
| Seleção de plano | Subscription Module | plans, subscriptions |
| Criação do tenant | Tenant Module | tenants, stores, tenant_domains |
| Importação de produto | Product/Import Module | imports, products, product_variants, product_media |
| Publicação na vitrine | Product Module | products.status |
| Navegação do cliente | Storefront Module | products, categories (read) |
| Adição ao carrinho | Cart Module | carts, cart_items |
| Checkout | Order Module | orders, order_items |
| Pagamento | Payment Module | payments, payment_transactions |
| Split e comissão | Billing Module | commissions, platform_fees |
| Fulfillment | Order Module | orders.fulfillmentStatus, shipments |
| Repasse ao lojista | Payout Module | payouts |
| Notificações | Notification Module | notifications (e-mail, push) |

### 3.5 Eventos e Gatilhos

| Evento | Gatilho | Consequência |
|--------|---------|--------------|
| `user.registered` | Cadastro completo | Envio de e-mail de verificação |
| `email.verified` | Clique no link | Libera seleção de plano |
| `subscription.created` | Pagamento do plano confirmado | Provisiona tenant e loja |
| `product.imported` | Job de importação concluído | Produto disponível para edição |
| `product.published` | Lojista publica | Visível no storefront |
| `order.created` | Checkout finalizado | Aguarda pagamento |
| `payment.approved` | Webhook do gateway | Marca pedido como pago, enfileira fulfillment |
| `payment.failed` | Webhook do gateway | Marca pedido como falho, notifica cliente |
| `order.shipped` | Lojista despacha | Atualiza tracking, notifica cliente |
| `order.delivered` | Tracking confirma entrega | Libera saldo para repasse |
| `payout.processed` | Ciclo de repasse executado | Transfere valor ao lojista |
| `subscription.overdue` | Fatura não paga | Inicia dunning |
| `subscription.cancelled` | Cancelamento efetivado | Desativa loja |

---

## 4. Modelagem do MongoDB

### 4.1 Visão Geral das Coleções

```mermaid
graph LR
    subgraph Global["Coleções Globais (sem tenantId)"]
        PU["platform_users"]
        PL["plans"]
        AL["audit_logs"]
        WE["webhook_events"]
    end

    subgraph Tenant["Coleções Multi-Tenant (com tenantId)"]
        TN["tenants"]
        TD["tenant_domains"]
        SUB["subscriptions"]
        BI["billing_invoices"]
        ST["stores"]
        SS["store_staff"]
        CU["customers"]
        AD["addresses"]
        PR["products"]
        PV["product_variants"]
        PMD["product_media"]
        CAT["categories"]
        IMP["imports"]
        CA["carts"]
        OR["orders"]
        OI["order_items"]
        PAY["payments"]
        PT["payment_transactions"]
        PO["payouts"]
        CO["commissions"]
        SQ["shipping_quotes"]
        SH["shipments"]
        NO["notifications"]
    end

    subgraph Auth["Coleções de Auth"]
        SE["sessions"]
        RT["refresh_tokens"]
        TF["two_factor_methods"]
    end
```

### 4.2 Detalhamento das Coleções

#### 4.2.1 platform_users (Global)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | Identificador único |
| email | String | E-mail único na plataforma |
| passwordHash | String | Hash bcrypt da senha |
| firstName | String | Primeiro nome |
| lastName | String | Sobrenome |
| role | Enum | `super-admin`, `admin-plataforma`, `lojista`, `staff-da-loja`, `cliente-final` |
| emailVerified | Boolean | Confirmação de e-mail |
| twoFactorEnabled | Boolean | 2FA ativo |
| status | Enum | `active`, `suspended`, `banned` |
| lastLoginAt | Date | Último login |
| createdAt | Date | Data de criação |
| updatedAt | Date | Última atualização |

**Índices:** `{ email: 1 }` (unique), `{ role: 1, status: 1 }`, `{ createdAt: -1 }`

---

#### 4.2.2 tenants (Global - referência central do tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | Identificador do tenant (= tenantId usado nas outras coleções) |
| ownerId | ObjectId | Ref → platform_users |
| name | String | Nome da empresa/loja |
| slug | String | Slug único para subdomínio |
| status | Enum | `active`, `trial`, `suspended`, `cancelled` |
| planId | ObjectId | Ref → plans |
| settings | Object | Configurações globais do tenant |
| createdAt | Date | |
| updatedAt | Date | |

**Índices:** `{ slug: 1 }` (unique), `{ ownerId: 1 }`, `{ status: 1 }`

---

#### 4.2.3 tenant_domains (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | Ref → tenants |
| domain | String | Domínio customizado (ex: minhaloja.com.br) |
| type | Enum | `subdomain`, `custom` |
| verified | Boolean | DNS verificado |
| sslStatus | Enum | `pending`, `active`, `failed` |
| createdAt | Date | |

**Índices:** `{ domain: 1 }` (unique), `{ tenantId: 1 }`

---

#### 4.2.4 plans (Global)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| name | String | Nome do plano (Starter, Pro, Enterprise) |
| slug | String | Identificador amigável |
| price | Number | Valor mensal em centavos |
| billingCycle | Enum | `monthly`, `yearly` |
| limits | Object | `{ products, staff, storage, domains, customThemes }` |
| features | Array[String] | Lista de features habilitadas |
| trialDays | Number | Dias de trial |
| active | Boolean | Disponível para contratação |
| sortOrder | Number | Ordenação visual |
| createdAt | Date | |

**Índices:** `{ slug: 1 }` (unique), `{ active: 1, sortOrder: 1 }`

---

#### 4.2.5 subscriptions (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | Ref → tenants |
| planId | ObjectId | Ref → plans |
| status | Enum | `trial`, `active`, `past_due`, `cancelled`, `suspended` |
| gatewaySubscriptionId | String | ID no gateway |
| gateway | Enum | `mercadopago`, `pagarme`, `asaas`, `stripe` |
| currentPeriodStart | Date | Início do ciclo |
| currentPeriodEnd | Date | Fim do ciclo |
| trialEndsAt | Date | Fim do trial |
| cancelledAt | Date | Data de cancelamento |
| dunningAttempts | Number | Tentativas de cobrança |
| createdAt | Date | |
| updatedAt | Date | |

**Índices:** `{ tenantId: 1 }` (unique - 1 sub ativa por tenant), `{ status: 1 }`, `{ currentPeriodEnd: 1 }`

---

#### 4.2.6 billing_invoices (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| subscriptionId | ObjectId | Ref → subscriptions |
| amount | Number | Valor em centavos |
| status | Enum | `pending`, `paid`, `overdue`, `cancelled` |
| dueDate | Date | Vencimento |
| paidAt | Date | Data de pagamento |
| gatewayInvoiceId | String | ID no gateway |
| items | Array[Object] | Itens da fatura |
| createdAt | Date | |

**Índices:** `{ tenantId: 1, createdAt: -1 }`, `{ status: 1, dueDate: 1 }`

---

#### 4.2.7 stores (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| name | String | Nome da loja |
| description | String | Descrição |
| logo | String | URL do logo |
| favicon | String | URL do favicon |
| theme | Object | Configurações de tema |
| seoSettings | Object | Title, description, keywords |
| socialLinks | Object | Instagram, Facebook, etc. |
| contactEmail | String | |
| contactPhone | String | |
| address | Object | Endereço fiscal |
| currency | String | `BRL` |
| locale | String | `pt-BR` |
| isPublished | Boolean | Loja visível ao público |
| createdAt | Date | |
| updatedAt | Date | |

**Índices:** `{ tenantId: 1 }` (unique), `{ isPublished: 1 }`

---

#### 4.2.8 store_staff (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| userId | ObjectId | Ref → platform_users |
| role | Enum | `owner`, `manager`, `editor`, `viewer` |
| permissions | Array[String] | Permissões granulares |
| invitedAt | Date | |
| acceptedAt | Date | |
| status | Enum | `pending`, `active`, `revoked` |

**Índices:** `{ tenantId: 1, userId: 1 }` (unique), `{ userId: 1 }`

---

#### 4.2.9 customers (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| userId | ObjectId | Ref → platform_users (opcional, guest checkout) |
| email | String | |
| firstName | String | |
| lastName | String | |
| phone | String | |
| cpf | String | CPF (criptografado) |
| totalOrders | Number | Contador desnormalizado |
| totalSpent | Number | Total gasto (centavos) |
| tags | Array[String] | Tags do lojista |
| createdAt | Date | |
| updatedAt | Date | |

**Índices:** `{ tenantId: 1, email: 1 }` (unique), `{ tenantId: 1, createdAt: -1 }`

---

#### 4.2.10 products (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| title | String | |
| slug | String | |
| description | String | |
| categoryId | ObjectId | Ref → categories |
| status | Enum | `draft`, `published`, `archived` |
| tags | Array[String] | |
| vendor | String | Fornecedor/marca |
| productType | String | Tipo de produto |
| seoTitle | String | |
| seoDescription | String | |
| sourceUrl | String | URL de importação original |
| sourceSupplier | String | Fornecedor de origem |
| createdAt | Date | |
| updatedAt | Date | |

**Índices:** `{ tenantId: 1, slug: 1 }` (unique), `{ tenantId: 1, status: 1 }`, `{ tenantId: 1, categoryId: 1 }`, texto: `{ title: "text", description: "text", tags: "text" }`

---

#### 4.2.11 product_variants (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| productId | ObjectId | Ref → products |
| sku | String | |
| title | String | Ex: "Azul / M" |
| price | Number | Preço em centavos |
| compareAtPrice | Number | Preço anterior (riscado) |
| costPrice | Number | Custo do fornecedor |
| stock | Number | Estoque disponível |
| weight | Number | Peso em gramas |
| dimensions | Object | `{ length, width, height }` |
| options | Array[Object] | `[{ name: "Cor", value: "Azul" }]` |
| barcode | String | |
| isDefault | Boolean | Variante padrão |
| createdAt | Date | |

**Índices:** `{ tenantId: 1, productId: 1 }`, `{ tenantId: 1, sku: 1 }` (sparse unique)

---

#### 4.2.12 product_media (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| productId | ObjectId | |
| url | String | URL no storage |
| thumbnailUrl | String | URL do thumbnail |
| alt | String | Texto alternativo |
| sortOrder | Number | Posição |
| type | Enum | `image`, `video` |
| createdAt | Date | |

**Índices:** `{ tenantId: 1, productId: 1, sortOrder: 1 }`

---

#### 4.2.13 categories (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| name | String | |
| slug | String | |
| parentId | ObjectId | Categoria pai (hierarquia) |
| description | String | |
| imageUrl | String | |
| sortOrder | Number | |
| isActive | Boolean | |

**Índices:** `{ tenantId: 1, slug: 1 }` (unique), `{ tenantId: 1, parentId: 1 }`

---

#### 4.2.14 imports (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| source | Enum | `url`, `csv`, `api` |
| sourceUrl | String | |
| status | Enum | `pending`, `processing`, `completed`, `failed` |
| totalItems | Number | |
| processedItems | Number | |
| failedItems | Number | |
| errors | Array[Object] | Erros detalhados |
| createdBy | ObjectId | Ref → platform_users |
| startedAt | Date | |
| completedAt | Date | |
| createdAt | Date | |

**Índices:** `{ tenantId: 1, createdAt: -1 }`, `{ status: 1 }`

---

#### 4.2.15 carts (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| customerId | ObjectId | Nullable (guest) |
| sessionId | String | Para guests |
| items | Array[Object] | `[{ variantId, quantity, price }]` |
| subtotal | Number | |
| couponCode | String | |
| discountAmount | Number | |
| expiresAt | Date | TTL para limpeza |
| createdAt | Date | |
| updatedAt | Date | |

**Índices:** `{ tenantId: 1, customerId: 1 }`, `{ tenantId: 1, sessionId: 1 }`, `{ expiresAt: 1 }` (TTL)

---

#### 4.2.16 orders (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| orderNumber | String | Número sequencial por tenant |
| customerId | ObjectId | |
| status | Enum | `pending`, `paid`, `processing`, `shipped`, `delivered`, `cancelled`, `refunded` |
| fulfillmentStatus | Enum | `unfulfilled`, `partial`, `fulfilled` |
| subtotal | Number | |
| shippingCost | Number | |
| discountAmount | Number | |
| taxAmount | Number | |
| total | Number | |
| shippingAddress | Object | Endereço de entrega (snapshot) |
| billingAddress | Object | Endereço de cobrança |
| notes | String | Observações do cliente |
| internalNotes | String | Notas internas do lojista |
| cancelledAt | Date | |
| cancelReason | String | |
| createdAt | Date | |
| updatedAt | Date | |

**Índices:** `{ tenantId: 1, orderNumber: 1 }` (unique), `{ tenantId: 1, status: 1, createdAt: -1 }`, `{ tenantId: 1, customerId: 1 }`

---

#### 4.2.17 order_items (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| orderId | ObjectId | |
| productId | ObjectId | |
| variantId | ObjectId | |
| title | String | Snapshot do nome |
| sku | String | |
| quantity | Number | |
| unitPrice | Number | |
| totalPrice | Number | |
| costPrice | Number | Custo para margem |
| fulfillmentStatus | Enum | `pending`, `shipped`, `delivered` |

**Índices:** `{ tenantId: 1, orderId: 1 }`

---

#### 4.2.18 payments (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| orderId | ObjectId | |
| gateway | Enum | `mercadopago`, `pagarme`, `asaas`, `stripe` |
| gatewayPaymentId | String | ID externo |
| method | Enum | `credit_card`, `debit_card`, `pix`, `boleto` |
| status | Enum | `pending`, `approved`, `failed`, `refunded`, `chargeback` |
| amount | Number | Valor pago em centavos |
| platformFee | Number | Taxa da plataforma |
| gatewayFee | Number | Taxa do gateway |
| netAmount | Number | Líquido para o lojista |
| paidAt | Date | |
| refundedAt | Date | |
| metadata | Object | Dados extras do gateway |
| createdAt | Date | |
| updatedAt | Date | |

**Índices:** `{ tenantId: 1, orderId: 1 }`, `{ gatewayPaymentId: 1 }`, `{ tenantId: 1, status: 1, createdAt: -1 }`

---

#### 4.2.19 payment_transactions (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| paymentId | ObjectId | Ref → payments |
| type | Enum | `charge`, `refund`, `chargeback`, `chargeback_reversal` |
| amount | Number | |
| gatewayTransactionId | String | |
| status | Enum | `success`, `failed`, `pending` |
| rawResponse | Object | Resposta bruta do gateway |
| createdAt | Date | |

**Índices:** `{ tenantId: 1, paymentId: 1 }`, `{ gatewayTransactionId: 1 }`

---

#### 4.2.20 payouts (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| amount | Number | Valor do repasse |
| status | Enum | `pending`, `processing`, `completed`, `failed` |
| periodStart | Date | Início do período |
| periodEnd | Date | Fim do período |
| ordersCount | Number | Quantidade de pedidos no período |
| gatewayTransferId | String | |
| bankAccount | Object | Dados bancários (snapshot) |
| processedAt | Date | |
| createdAt | Date | |

**Índices:** `{ tenantId: 1, createdAt: -1 }`, `{ status: 1, createdAt: 1 }`

---

#### 4.2.21 commissions (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| orderId | ObjectId | |
| paymentId | ObjectId | |
| type | Enum | `percentage`, `fixed`, `transaction_fee` |
| rate | Number | Porcentagem ou valor fixo |
| amount | Number | Valor calculado |
| description | String | |
| createdAt | Date | |

**Índices:** `{ tenantId: 1, orderId: 1 }`, `{ tenantId: 1, createdAt: -1 }`

---

#### 4.2.22 shipping_quotes (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| orderId | ObjectId | |
| carrier | String | Transportadora |
| service | String | Tipo de serviço |
| price | Number | |
| estimatedDays | Number | |
| selected | Boolean | Opção escolhida pelo cliente |
| expiresAt | Date | |
| createdAt | Date | |

**Índices:** `{ tenantId: 1, orderId: 1 }`, `{ expiresAt: 1 }` (TTL)

---

#### 4.2.23 shipments (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| orderId | ObjectId | |
| carrier | String | |
| trackingCode | String | |
| trackingUrl | String | |
| status | Enum | `pending`, `shipped`, `in_transit`, `delivered`, `returned` |
| shippedAt | Date | |
| deliveredAt | Date | |
| items | Array[ObjectId] | Refs → order_items |
| createdAt | Date | |
| updatedAt | Date | |

**Índices:** `{ tenantId: 1, orderId: 1 }`, `{ trackingCode: 1 }`

---

#### 4.2.24 webhook_events (Global)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| source | String | Gateway/serviço de origem |
| eventType | String | Tipo do evento |
| payload | Object | Body completo recebido |
| status | Enum | `received`, `processed`, `failed`, `ignored` |
| attempts | Number | Tentativas de processamento |
| processedAt | Date | |
| error | String | Erro se falhou |
| idempotencyKey | String | Chave de idempotência |
| createdAt | Date | |

**Índices:** `{ idempotencyKey: 1 }` (unique), `{ source: 1, eventType: 1, createdAt: -1 }`, `{ status: 1 }`

---

#### 4.2.25 audit_logs (Global)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | Nullable (ações globais) |
| userId | ObjectId | Quem executou |
| action | String | `user.login`, `product.delete`, `payment.refund` |
| resource | String | Tipo do recurso |
| resourceId | ObjectId | |
| changes | Object | `{ before, after }` |
| ip | String | |
| userAgent | String | |
| createdAt | Date | |

**Índices:** `{ tenantId: 1, createdAt: -1 }`, `{ userId: 1, createdAt: -1 }`, `{ action: 1 }`, TTL opcional para retenção

---

#### 4.2.26 notifications (Multi-tenant)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| _id | ObjectId | |
| tenantId | ObjectId | |
| recipientId | ObjectId | |
| channel | Enum | `email`, `sms`, `push`, `in_app` |
| type | String | Template identifier |
| title | String | |
| body | String | |
| data | Object | Dados contextuais |
| status | Enum | `pending`, `sent`, `failed`, `read` |
| sentAt | Date | |
| readAt | Date | |
| createdAt | Date | |

**Índices:** `{ tenantId: 1, recipientId: 1, createdAt: -1 }`, `{ status: 1 }`

---

#### 4.2.27 sessions / refresh_tokens / two_factor_methods

**sessions:**
- `userId`, `token`, `ip`, `userAgent`, `expiresAt`, `createdAt`
- Índices: `{ token: 1 }` (unique), `{ expiresAt: 1 }` (TTL)

**refresh_tokens:**
- `userId`, `token` (hash), `family`, `expiresAt`, `revoked`, `revokedAt`, `createdAt`
- Índices: `{ token: 1 }` (unique), `{ userId: 1, family: 1 }`, `{ expiresAt: 1 }` (TTL)

**two_factor_methods:**
- `userId`, `type` (`totp`, `sms`, `email`), `secret` (criptografado), `verified`, `createdAt`
- Índices: `{ userId: 1, type: 1 }` (unique)

### 4.3 Estratégia de TTL

| Coleção | Campo TTL | Expiração |
|---------|-----------|-----------|
| carts | expiresAt | 7 dias após última atualização |
| sessions | expiresAt | Conforme configuração (default 24h) |
| refresh_tokens | expiresAt | 30 dias |
| shipping_quotes | expiresAt | 30 minutos |
| webhook_events | createdAt | 90 dias (retenção) |

### 4.4 Distinção Global vs. Multi-Tenant

| Coleção | Escopo | Justificativa |
|---------|--------|---------------|
| platform_users | Global | Usuário pode pertencer a múltiplos tenants |
| plans | Global | Planos definidos pela plataforma |
| audit_logs | Global (com tenantId opcional) | Auditoria cruzada |
| webhook_events | Global | Eventos externos antes de resolução de tenant |
| Todas as outras | Multi-tenant | Dados segregados por `tenantId` obrigatório |

---

## 5. APIs REST por Domínio

### 5.1 Convenções Gerais

- **Base URL:** `/api/v1`
- **Autenticação:** Bearer token JWT no header `Authorization`
- **Formato:** JSON
- **Paginação:** `?page=1&limit=20` → resposta com `{ data, meta: { total, page, limit, pages } }`
- **Erros:** `{ error: { code, message, details } }` com HTTP status codes adequados
- **Versionamento:** via path (`/v1/`)
- **Rate Limit:** headers `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`

### 5.2 Autenticação e Sessão

| Método | Path | Auth | Role | Descrição |
|--------|------|------|------|-----------|
| POST | `/auth/register` | - | - | Cadastro de novo usuário |
| POST | `/auth/login` | - | - | Login com e-mail e senha |
| POST | `/auth/refresh` | Refresh Token | * | Renovar access token |
| POST | `/auth/logout` | JWT | * | Invalidar sessão |
| POST | `/auth/forgot-password` | - | - | Solicitar reset de senha |
| POST | `/auth/reset-password` | Token param | - | Confirmar nova senha |
| POST | `/auth/verify-email` | Token param | - | Confirmar e-mail |
| GET | `/auth/me` | JWT | * | Dados do usuário logado |
| PATCH | `/auth/me` | JWT | * | Atualizar perfil |
| POST | `/auth/2fa/enable` | JWT | * | Habilitar 2FA |
| POST | `/auth/2fa/verify` | JWT | * | Verificar código 2FA |
| DELETE | `/auth/2fa/disable` | JWT | * | Desabilitar 2FA |

**Payload POST /auth/register:**
```
{ email, password, firstName, lastName }
```
**Resposta sucesso:** `201 { user, accessToken, refreshToken }`

**Payload POST /auth/login:**
```
{ email, password, twoFactorCode? }
```
**Resposta sucesso:** `200 { user, accessToken, refreshToken }`

---

### 5.3 Tenants, Lojas e Onboarding

| Método | Path | Auth | Role | Descrição |
|--------|------|------|------|-----------|
| POST | `/tenants` | JWT | lojista | Criar tenant (pós-assinatura) |
| GET | `/tenants/me` | JWT | lojista, staff | Dados do tenant atual |
| PATCH | `/tenants/me` | JWT | lojista | Atualizar configurações |
| GET | `/tenants/me/store` | JWT | lojista, staff | Dados da loja |
| PATCH | `/tenants/me/store` | JWT | lojista | Atualizar loja |
| POST | `/tenants/me/domains` | JWT | lojista | Adicionar domínio customizado |
| GET | `/tenants/me/domains` | JWT | lojista, staff | Listar domínios |
| DELETE | `/tenants/me/domains/:id` | JWT | lojista | Remover domínio |
| POST | `/tenants/me/domains/:id/verify` | JWT | lojista | Verificar DNS |
| GET | `/tenants/me/staff` | JWT | lojista | Listar staff |
| POST | `/tenants/me/staff/invite` | JWT | lojista | Convidar membro |
| PATCH | `/tenants/me/staff/:id` | JWT | lojista | Atualizar permissões |
| DELETE | `/tenants/me/staff/:id` | JWT | lojista | Remover membro |

---

### 5.4 Planos, Assinatura e Billing

| Método | Path | Auth | Role | Descrição |
|--------|------|------|------|-----------|
| GET | `/plans` | - | - | Listar planos disponíveis |
| GET | `/plans/:id` | - | - | Detalhes de um plano |
| POST | `/subscriptions` | JWT | lojista | Criar assinatura |
| GET | `/subscriptions/me` | JWT | lojista | Assinatura atual |
| POST | `/subscriptions/me/upgrade` | JWT | lojista | Upgrade de plano |
| POST | `/subscriptions/me/downgrade` | JWT | lojista | Downgrade de plano |
| POST | `/subscriptions/me/cancel` | JWT | lojista | Cancelar assinatura |
| POST | `/subscriptions/me/reactivate` | JWT | lojista | Reativar assinatura |
| GET | `/billing/invoices` | JWT | lojista | Listar faturas |
| GET | `/billing/invoices/:id` | JWT | lojista | Detalhe de fatura |
| GET | `/billing/payment-methods` | JWT | lojista | Métodos de pagamento |
| POST | `/billing/payment-methods` | JWT | lojista | Adicionar método |
| DELETE | `/billing/payment-methods/:id` | JWT | lojista | Remover método |

---

### 5.5 Catálogo e Importação de Produtos

| Método | Path | Auth | Role | Descrição |
|--------|------|------|------|-----------|
| GET | `/products` | JWT | lojista, staff | Listar produtos do tenant |
| POST | `/products` | JWT | lojista, staff | Criar produto manualmente |
| GET | `/products/:id` | JWT | lojista, staff | Detalhe do produto |
| PATCH | `/products/:id` | JWT | lojista, staff | Atualizar produto |
| DELETE | `/products/:id` | JWT | lojista | Excluir produto |
| POST | `/products/:id/publish` | JWT | lojista, staff | Publicar |
| POST | `/products/:id/unpublish` | JWT | lojista, staff | Despublicar |
| POST | `/products/:id/duplicate` | JWT | lojista, staff | Duplicar produto |
| GET | `/products/:id/variants` | JWT | lojista, staff | Listar variantes |
| POST | `/products/:id/variants` | JWT | lojista, staff | Criar variante |
| PATCH | `/products/:id/variants/:vid` | JWT | lojista, staff | Atualizar variante |
| DELETE | `/products/:id/variants/:vid` | JWT | lojista, staff | Excluir variante |
| POST | `/products/:id/media` | JWT | lojista, staff | Upload de mídia |
| DELETE | `/products/:id/media/:mid` | JWT | lojista, staff | Remover mídia |
| POST | `/imports` | JWT | lojista, staff | Iniciar importação |
| GET | `/imports` | JWT | lojista, staff | Listar importações |
| GET | `/imports/:id` | JWT | lojista, staff | Status da importação |
| GET | `/categories` | JWT | lojista, staff | Listar categorias |
| POST | `/categories` | JWT | lojista, staff | Criar categoria |
| PATCH | `/categories/:id` | JWT | lojista, staff | Atualizar categoria |
| DELETE | `/categories/:id` | JWT | lojista | Excluir categoria |

---

### 5.6 Clientes, Carrinho e Checkout

| Método | Path | Auth | Role | Descrição |
|--------|------|------|------|-----------|
| GET | `/customers` | JWT | lojista, staff | Listar clientes |
| GET | `/customers/:id` | JWT | lojista, staff | Detalhe do cliente |
| PATCH | `/customers/:id` | JWT | lojista, staff | Atualizar dados |
| GET | `/customers/:id/orders` | JWT | lojista, staff | Pedidos do cliente |
| POST | `/cart/items` | JWT/Session | cliente | Adicionar item ao carrinho |
| PATCH | `/cart/items/:id` | JWT/Session | cliente | Atualizar quantidade |
| DELETE | `/cart/items/:id` | JWT/Session | cliente | Remover item |
| GET | `/cart` | JWT/Session | cliente | Ver carrinho |
| POST | `/cart/coupon` | JWT/Session | cliente | Aplicar cupom |
| DELETE | `/cart/coupon` | JWT/Session | cliente | Remover cupom |
| POST | `/checkout` | JWT/Session | cliente | Iniciar checkout |
| POST | `/checkout/shipping` | JWT/Session | cliente | Calcular frete |
| POST | `/checkout/pay` | JWT/Session | cliente | Efetuar pagamento |

---

### 5.7 Pedidos e Fulfillment

| Método | Path | Auth | Role | Descrição |
|--------|------|------|------|-----------|
| GET | `/orders` | JWT | lojista, staff | Listar pedidos |
| GET | `/orders/:id` | JWT | lojista, staff | Detalhe do pedido |
| PATCH | `/orders/:id` | JWT | lojista, staff | Atualizar observações |
| POST | `/orders/:id/cancel` | JWT | lojista | Cancelar pedido |
| POST | `/orders/:id/refund` | JWT | lojista | Solicitar reembolso |
| POST | `/orders/:id/fulfill` | JWT | lojista, staff | Marcar como despachado |
| POST | `/orders/:id/shipment` | JWT | lojista, staff | Criar envio com tracking |
| GET | `/orders/:id/shipment` | JWT | lojista, staff, cliente | Consultar rastreamento |
| GET | `/orders/:id/timeline` | JWT | lojista, staff | Timeline de eventos |

---

### 5.8 Pagamentos e Webhooks

| Método | Path | Auth | Role | Descrição |
|--------|------|------|------|-----------|
| GET | `/payments` | JWT | lojista | Listar pagamentos |
| GET | `/payments/:id` | JWT | lojista | Detalhe do pagamento |
| POST | `/payments/:id/refund` | JWT | lojista | Reembolsar |
| GET | `/payouts` | JWT | lojista | Listar repasses |
| GET | `/payouts/:id` | JWT | lojista | Detalhe do repasse |
| GET | `/commissions` | JWT | lojista | Listar comissões |
| POST | `/webhooks/mercadopago` | Signature | - | Receber webhook MP |
| POST | `/webhooks/pagarme` | Signature | - | Receber webhook Pagar.me |
| POST | `/webhooks/asaas` | Signature | - | Receber webhook Asaas |
| POST | `/webhooks/stripe` | Signature | - | Receber webhook Stripe |

---

### 5.9 Storefront Público

| Método | Path | Auth | Role | Descrição |
|--------|------|------|------|-----------|
| GET | `/storefront/info` | - | - | Dados públicos da loja (resolve tenant via header/domínio) |
| GET | `/storefront/products` | - | - | Produtos publicados |
| GET | `/storefront/products/:slug` | - | - | Detalhe de produto |
| GET | `/storefront/categories` | - | - | Categorias da loja |
| GET | `/storefront/categories/:slug/products` | - | - | Produtos de uma categoria |
| GET | `/storefront/search` | - | - | Busca de produtos |
| POST | `/storefront/auth/register` | - | - | Cadastro de cliente final |
| POST | `/storefront/auth/login` | - | - | Login de cliente final |
| GET | `/storefront/account/orders` | JWT | cliente | Meus pedidos |
| GET | `/storefront/account/orders/:id` | JWT | cliente | Detalhe do meu pedido |

---

### 5.10 Super Admin da Plataforma

| Método | Path | Auth | Role | Descrição |
|--------|------|------|------|-----------|
| GET | `/admin/dashboard` | JWT | super-admin | Métricas gerais |
| GET | `/admin/tenants` | JWT | super-admin | Listar todos os tenants |
| GET | `/admin/tenants/:id` | JWT | super-admin | Detalhe de um tenant |
| PATCH | `/admin/tenants/:id` | JWT | super-admin | Atualizar tenant |
| POST | `/admin/tenants/:id/suspend` | JWT | super-admin | Suspender tenant |
| POST | `/admin/tenants/:id/activate` | JWT | super-admin | Reativar tenant |
| GET | `/admin/users` | JWT | super-admin | Listar usuários |
| GET | `/admin/subscriptions` | JWT | super-admin | Listar assinaturas |
| GET | `/admin/billing/revenue` | JWT | super-admin | Relatório de receita |
| GET | `/admin/billing/commissions` | JWT | super-admin | Relatório de comissões |
| GET | `/admin/plans` | JWT | super-admin | Listar planos |
| POST | `/admin/plans` | JWT | super-admin | Criar plano |
| PATCH | `/admin/plans/:id` | JWT | super-admin | Atualizar plano |
| GET | `/admin/audit-logs` | JWT | super-admin | Logs de auditoria |
| GET | `/admin/webhooks` | JWT | super-admin | Webhook events |
| GET | `/admin/system/health` | JWT | super-admin | Health check do sistema |

---

### 5.11 Upload e Mídia

| Método | Path | Auth | Role | Descrição |
|--------|------|------|------|-----------|
| POST | `/media/upload` | JWT | lojista, staff | Upload genérico |
| POST | `/media/upload/bulk` | JWT | lojista, staff | Upload em lote |
| DELETE | `/media/:id` | JWT | lojista | Remover arquivo |
| GET | `/media` | JWT | lojista, staff | Listar arquivos do tenant |

---

### 5.12 Mapa de Domínios de API

```mermaid
graph TD
    API["/api/v1"]

    API --> AUTH["/auth"]
    API --> TENANTS["/tenants"]
    API --> PLANS["/plans"]
    API --> SUBS["/subscriptions"]
    API --> BILLING["/billing"]
    API --> PRODUCTS["/products"]
    API --> CATEGORIES["/categories"]
    API --> IMPORTS["/imports"]
    API --> CUSTOMERS["/customers"]
    API --> CART["/cart"]
    API --> CHECKOUT["/checkout"]
    API --> ORDERS["/orders"]
    API --> PAYMENTS["/payments"]
    API --> PAYOUTS["/payouts"]
    API --> COMMISSIONS["/commissions"]
    API --> WEBHOOKS["/webhooks"]
    API --> STOREFRONT["/storefront"]
    API --> ADMIN["/admin"]
    API --> MEDIA["/media"]
```

---

## 6. Estratégia Multi-Tenant

### 6.1 Abordagem Adotada

**Shared database + shared collections + campo `tenantId` obrigatório.**

| Abordagem | Prós | Contras | Veredicto |
|-----------|------|---------|-----------|
| Database por tenant | Isolamento forte, backup individual | Alto custo, migrations complexas, conexões explodindo | Rejeitado |
| Collection por tenant | Isolamento moderado | Cardinalidade explosiva, manutenção inviável em escala | Rejeitado |
| **Shared DB + tenantId** | **Custo baixo, migrations simples, analytics globais, onboarding rápido** | **Requer disciplina no código** | **Adotado** |

### 6.2 Resolução de Tenant

```mermaid
sequenceDiagram
    participant REQ as Request
    participant NGINX as Nginx/Reverse Proxy
    participant MW as Middleware Tenant Resolver
    participant DB as MongoDB

    REQ->>NGINX: loja1.imperiostore.com.br ou minhaloja.com.br
    NGINX->>MW: Extrai Host header

    alt Subdomínio padrão
        MW->>DB: Busca tenant por slug (cache Redis)
    else Domínio customizado
        MW->>DB: Busca em tenant_domains por domain (cache Redis)
    end

    DB-->>MW: Retorna tenant
    MW->>MW: Injeta tenantId no request context
    MW->>MW: Valida status do tenant (active/trial)

    alt Tenant inválido ou suspenso
        MW-->>REQ: 404 ou 503
    else Tenant válido
        MW-->>REQ: Continua para o handler
    end
```

### 6.3 Roteamento por Domínio

| Tipo | Padrão | Exemplo | Resolução |
|------|--------|---------|-----------|
| Subdomínio padrão | `{slug}.imperiostore.com.br` | `meushoes.imperiostore.com.br` | Extrai slug do Host → busca em `tenants.slug` |
| Domínio customizado | `qualquer.com.br` | `www.meushoes.com.br` | Busca em `tenant_domains.domain` |
| Painel lojista | `app.imperiostore.com.br` | - | Resolve via JWT (tenantId no token) |
| Admin | `admin.imperiostore.com.br` | - | Sem tenant — acesso global |

### 6.4 Isolamento na Camada de Acesso a Dados

**Regras obrigatórias:**

1. Todo repositório/serviço que acessa dados multi-tenant DEVE receber `tenantId` como parâmetro obrigatório.
2. A camada de acesso a dados deve injetar `{ tenantId }` automaticamente em todas as queries, sem depender do desenvolvedor lembrar.
3. Índices compostos devem iniciar com `tenantId` para otimizar queries escopadas.
4. Queries sem escopo de tenant são proibidas fora de módulos admin.
5. Testes automatizados de isolamento devem validar que dados de um tenant nunca vazam para outro.

### 6.5 Cache por Tenant

| Dado | Chave Redis | TTL | Invalidação |
|------|-------------|-----|-------------|
| Dados da loja | `tenant:{id}:store` | 5 min | Update da loja |
| Catálogo | `tenant:{id}:products:page:{n}` | 2 min | CRUD de produto |
| Resolução de domínio | `domain:{domain}` | 10 min | Alteração de domínio |
| Resolução de slug | `slug:{slug}` | 10 min | Alteração de slug |
| Carrinho | `tenant:{id}:cart:{sessionId}` | 7 dias | Ação no carrinho |

### 6.6 Limites e Feature Flags por Tenant

Os limites são derivados do plano assinado (ver seção 9) e verificados em middleware/service layer:

- Quantidade máxima de produtos
- Quantidade de staff convidados
- Storage de mídia
- Domínios customizados
- Temas customizados
- Integrações disponíveis

### 6.7 Riscos e Mitigações

| Risco | Mitigação |
|-------|-----------|
| Query sem filtro de tenantId | Camada de repositório obrigatória; lint rule customizado |
| Vazamento de dados via join/lookup | Não fazer lookups cross-tenant; validar tenantId em aggregations |
| Cache poluído entre tenants | Prefixo `tenant:{id}` obrigatório em todas as chaves |
| Escalonamento de permissão | Validar tenantId do JWT vs. recurso acessado em todo handler |
| Performance degradada por tenant grande | Índices compostos + monitoramento de slow queries por tenant |

---

## 7. Autenticação e Autorização

### 7.1 Estratégia de Tokens

| Token | Tipo | Validade | Armazenamento |
|-------|------|----------|---------------|
| Access Token | JWT (signed HS256/RS256) | 15 minutos | Memory / HTTP-only cookie |
| Refresh Token | Opaque (hash no banco) | 30 dias | HTTP-only cookie (secure, sameSite) |
| Verification Token | UUID | 24 horas | Banco (hash) |
| Password Reset Token | UUID | 1 hora | Banco (hash) |

**Payload do Access Token:**
```
{
  sub: userId,
  tenantId: tenantId (nullable para super-admin),
  role: role,
  permissions: [...],
  iat: issued_at,
  exp: expiration
}
```

### 7.2 Fluxo de Autenticação

```mermaid
sequenceDiagram
    participant U as Usuário
    participant F as Frontend
    participant API as API
    participant DB as MongoDB
    participant R as Redis

    U->>F: Email + Senha
    F->>API: POST /auth/login
    API->>DB: Busca usuário por email
    API->>API: Verifica bcrypt(senha, hash)

    alt 2FA habilitado
        API-->>F: 200 { requires2FA: true, tempToken }
        U->>F: Código TOTP
        F->>API: POST /auth/2fa/verify { tempToken, code }
        API->>API: Valida TOTP
    end

    API->>DB: Cria refresh_token
    API->>R: Registra sessão ativa
    API-->>F: 200 { accessToken, refreshToken (cookie) }

    Note over F,API: A cada request
    F->>API: Authorization: Bearer {accessToken}
    API->>API: Verifica JWT signature + exp
    API->>API: Extrai userId, tenantId, role

    Note over F,API: Quando access token expira
    F->>API: POST /auth/refresh (cookie com refreshToken)
    API->>DB: Valida refresh_token (hash, family, not revoked)
    API->>DB: Revoga token antigo, cria novo
    API-->>F: Novo accessToken + refreshToken (rotação)
```

### 7.3 Segurança de Senhas

| Aspecto | Implementação |
|---------|---------------|
| Hash | bcrypt com cost factor 12 |
| Política de senha | Mínimo 8 caracteres, 1 maiúscula, 1 número |
| Tentativas de login | Máximo 5 falhas → bloqueio temporário 15min |
| Detecção de breach | Verificação opcional contra HaveIBeenPwned (hash prefix) |

### 7.4 Recuperação de Senha

1. Usuário solicita reset → API gera token UUID, salva hash no banco com TTL 1h.
2. E-mail enviado com link contendo token.
3. Usuário acessa link → frontend valida token → usuário define nova senha.
4. API verifica token, atualiza passwordHash, revoga todos os refresh_tokens do usuário.

### 7.5 Two-Factor Authentication (2FA)

| Método | Prioridade | Descrição |
|--------|-----------|-----------|
| TOTP | Principal | Google Authenticator / Authy — via secret compartilhado |
| E-mail | Fallback | Código temporário de 6 dígitos |
| SMS | Futuro | Código via SMS (custo por envio) |

### 7.6 RBAC — Roles e Permissões

```mermaid
graph TD
    SA["super-admin"] --> AP["admin-plataforma"]
    AP --> LJ["lojista"]
    LJ --> ST["staff-da-loja"]
    CF["cliente-final"]

    SA -.->|Acesso total| ALL["Todos os recursos"]
    AP -.->|Gestão operacional| OPS["Tenants, billing, suporte"]
    LJ -.->|Gestão da loja| STORE["Produtos, pedidos, config, staff"]
    ST -.->|Acesso delegado| PARTIAL["Conforme permissões atribuídas"]
    CF -.->|Compras| BUY["Carrinho, pedidos, perfil"]
```

### 7.7 Matriz de Permissões

| Recurso | super-admin | admin-plataforma | lojista | staff-da-loja | cliente-final |
|---------|:-----------:|:----------------:|:-------:|:-------------:|:-------------:|
| Gerenciar plataforma | total | parcial | - | - | - |
| Gerenciar tenants | total | visualizar/suspender | próprio | - | - |
| Gerenciar planos | CRUD | visualizar | - | - | - |
| Gerenciar produtos | - | - | CRUD | conforme permissão | - |
| Gerenciar pedidos | - | - | total | conforme permissão | próprios |
| Gerenciar staff | - | - | CRUD | - | - |
| Gerenciar billing | total | visualizar | próprio | - | - |
| Configurar loja | - | - | total | conforme permissão | - |
| Comprar na loja | - | - | - | - | total |
| Ver auditoria | total | total | próprio tenant | - | - |
| Relatórios globais | total | total | - | - | - |
| Relatórios da loja | - | - | total | conforme permissão | - |

### 7.8 Permissões Granulares para Staff

O lojista pode atribuir combinações de permissões ao staff:

- `products.read`, `products.write`, `products.delete`
- `orders.read`, `orders.write`, `orders.fulfill`
- `customers.read`, `customers.write`
- `analytics.read`
- `settings.read`, `settings.write`
- `media.upload`, `media.delete`

### 7.9 Auditoria de Ações Críticas

Ações que geram `audit_log`:
- Login/logout (sucesso e falha)
- Alteração de senha
- Habilitação/desabilitação de 2FA
- Criação/exclusão de produtos
- Alteração de status de pedidos
- Reembolsos e cancelamentos
- Alterações de configuração da loja
- Convite/remoção de staff
- Ações de super-admin sobre tenants

---

## 8. Pagamentos, Taxas, Comissões e Repasses

### 8.1 Arquitetura de Pagamentos em Camadas

```mermaid
graph TD
    subgraph "Camada 3 — Abstração Interna"
        ORCH["Orquestrador de Pagamentos"]
        ADAPT["Adaptadores por Gateway"]
        RECON["Reconciliação"]
        SPLIT["Motor de Split/Comissão"]
    end

    subgraph "Camada 1 — Brasil-first"
        MP["Mercado Pago"]
        PG["Pagar.me"]
        AS["Asaas"]
    end

    subgraph "Camada 2 — Internacional"
        ST["Stripe"]
    end

    ORCH --> ADAPT
    ADAPT --> MP
    ADAPT --> PG
    ADAPT --> AS
    ADAPT --> ST

    ORCH --> SPLIT
    ORCH --> RECON
```

### 8.2 Gateways e Capacidades

| Capacidade | Mercado Pago | Pagar.me | Asaas | Stripe |
|------------|:------------:|:--------:|:-----:|:------:|
| Cartão de crédito | sim | sim | sim | sim |
| Cartão de débito | sim | sim | - | sim |
| PIX | sim | sim | sim | - |
| Boleto | sim | sim | sim | - |
| Recorrência nativa | sim | sim | sim | sim |
| Split de pagamento | sim | sim | parcial | sim |
| Marketplace/subcontas | sim | sim | sim | Connect |
| Antifraude integrado | sim | sim | - | Radar |
| Webhook confiável | sim | sim | sim | sim |
| Payout/Transfer | sim | sim | sim | sim |

### 8.3 Modelo de Receita da Plataforma

| Fonte de Receita | Descrição | Quando cobra |
|------------------|-----------|--------------|
| Mensalidade | Plano recorrente do lojista | Mensal ou anual |
| Taxa por transação | Porcentagem sobre cada venda | A cada pagamento aprovado |
| Taxa fixa por transação | Valor fixo por operação | A cada pagamento aprovado |
| Comissão sobre GMV | Percentual sobre volume bruto | Calculado no split |
| Add-ons/extras | Recursos adicionais pagos | Conforme contratação |

### 8.4 Fluxo de Pagamento de Pedido com Split

```mermaid
sequenceDiagram
    participant CF as Cliente Final
    participant API as API
    participant SPLIT as Motor de Split
    participant GW as Gateway
    participant DB as MongoDB

    CF->>API: POST /checkout/pay { method, cardToken }
    API->>SPLIT: Calcula distribuição

    Note over SPLIT: Valor total: R$ 100,00
    Note over SPLIT: Taxa plataforma: 5% = R$ 5,00
    Note over SPLIT: Taxa gateway: ~3% = R$ 3,00
    Note over SPLIT: Líquido lojista: R$ 92,00

    API->>GW: Cria transação com split/recipients
    GW-->>API: Transação criada (pending)

    Note over GW: Processamento async

    GW->>API: Webhook: payment.approved
    API->>DB: Registra payment (status=approved)
    API->>DB: Registra payment_transaction
    API->>DB: Registra commission
    API->>DB: Atualiza order.status = paid
    API->>API: Enfileira notificação ao lojista
    API->>API: Enfileira notificação ao cliente
```

### 8.5 Fluxo de Assinatura Recorrente

```mermaid
sequenceDiagram
    participant LJ as Lojista
    participant API as API
    participant GW as Gateway
    participant DB as MongoDB
    participant QUEUE as Fila

    LJ->>API: POST /subscriptions { planId, paymentMethod }
    API->>GW: Cria assinatura recorrente
    GW-->>API: Assinatura criada

    API->>DB: Cria subscription (status=active/trial)
    API->>DB: Provisiona tenant + store

    Note over GW: A cada ciclo de cobrança
    GW->>API: Webhook: invoice.paid
    API->>DB: Cria billing_invoice (status=paid)
    API->>DB: Atualiza currentPeriodEnd

    Note over GW: Se cobrança falha
    GW->>API: Webhook: invoice.payment_failed
    API->>DB: subscription.status = past_due
    API->>DB: billing_invoice.status = overdue
    API->>QUEUE: Enfileira dunning (e-mail de aviso)

    Note over API: Após N tentativas sem sucesso
    API->>DB: subscription.status = suspended
    API->>DB: tenant.status = suspended
    API->>QUEUE: Notifica lojista sobre suspensão
```

### 8.6 Repasse ao Lojista

| Aspecto | Definição |
|---------|-----------|
| Ciclo de repasse | Configurável: D+14 (padrão), D+30 ou D+2 (plano premium) |
| Condição de liberação | Pedido entregue OU prazo de segurança expirado |
| Valor do repasse | Valor bruto - taxa plataforma - taxa gateway - comissão |
| Método | Transfer/payout via gateway para conta bancária cadastrada |
| Conciliação | Job diário compara transações gateway × registros internos |

### 8.7 Tratamento de Webhooks

**Princípios obrigatórios:**
1. **Idempotência** — cada webhook possui `idempotencyKey`; se já processado, retorna 200 sem reprocessar.
2. **Verificação de assinatura** — validar HMAC/signature do gateway antes de processar.
3. **Armazenamento raw** — salvar payload bruto em `webhook_events` antes de processar.
4. **Retry-safe** — processamento deve ser idempotente por natureza.
5. **Timeout tolerante** — responder 200 rapidamente, processar em background via fila.

### 8.8 Conciliação Financeira

- **Job diário** verifica: transações no gateway × registros em `payment_transactions`.
- Identifica divergências: pagamentos sem registro, valores inconsistentes.
- Gera alerta para equipe financeira/admin.
- Registra resultado em `audit_logs`.

### 8.9 Antifraude

| Camada | Implementação |
|--------|---------------|
| Gateway | Utilizar antifraude nativo (Mercado Pago Shield, Pagar.me) |
| Plataforma | Regras internas: velocity check, blacklist de CPF/e-mail, geolocalização |
| Futuro | Integração com serviço externo (ClearSale, Konduto) via adapter |

### 8.10 Chargebacks e Disputas

1. Gateway notifica via webhook: `chargeback.created`
2. API registra `payment_transaction` tipo `chargeback`
3. Bloqueia valor no saldo do lojista
4. Notifica lojista para enviar evidências
5. Se perdido: desconta do saldo; se ganho: libera valor
6. Registro completo em `audit_logs`

---

## 9. Estrutura SaaS, Planos e Billing

### 9.1 Tiers de Planos

| Plano | Público-alvo | Posicionamento |
|-------|-------------|----------------|
| **Starter** | Iniciantes testando dropshipping | Baixo custo, funcionalidades básicas |
| **Pro** | Lojistas em crescimento | Recursos avançados, menor taxa por venda |
| **Business** | Operações consolidadas | Limites altos, suporte prioritário |
| **Enterprise** | Grandes operações | Customizado, SLA dedicado |

### 9.2 Limites por Plano

| Recurso | Starter | Pro | Business | Enterprise |
|---------|---------|-----|----------|-----------|
| Produtos | 100 | 1.000 | 10.000 | Ilimitado |
| Staff | 1 | 3 | 10 | Ilimitado |
| Storage (GB) | 1 | 5 | 25 | 100+ |
| Domínios customizados | 0 | 1 | 3 | Ilimitado |
| Temas customizados | Não | Sim | Sim | Sim |
| Importação em massa | Não | Sim | Sim | Sim |
| Relatórios avançados | Não | Básico | Completo | Completo + API |
| Suporte | E-mail | Chat | Prioritário | Dedicado |
| Taxa por venda | 5% | 3,5% | 2% | Negociável |
| Taxa fixa por transação | R$ 1,50 | R$ 1,00 | R$ 0,50 | Negociável |

### 9.3 Trial

| Aspecto | Definição |
|---------|-----------|
| Duração | 14 dias (configurável por plano) |
| Funcionalidades | Acesso completo ao plano escolhido |
| Limitação | Loja não publica (ou com banner "em construção") |
| Conversão | Solicita pagamento ao final; se não pagar, suspende |
| Notificações | D-3, D-1, D0, D+3, D+7 |

### 9.4 Upgrade e Downgrade

| Ação | Comportamento |
|------|--------------|
| Upgrade | Imediato; cobra diferença pro-rata do ciclo restante |
| Downgrade | Efetivo no próximo ciclo; valida se limites do novo plano comportam uso atual |
| Downgrade com excesso | Bloqueia até que lojista reduza recursos (ex: excluir produtos excedentes) |

### 9.5 Dunning (Cobrança de Inadimplentes)

| Tentativa | Timing | Ação |
|-----------|--------|------|
| 1ª | Dia do vencimento | Cobrança normal |
| 2ª | D+3 | Retry + e-mail de aviso |
| 3ª | D+7 | Retry + e-mail urgente |
| 4ª | D+10 | Retry + notificação de suspensão iminente |
| Suspensão | D+14 | Loja suspensa (offline); acesso admin mantido |
| Cancelamento | D+30 | Cancelamento definitivo; dados retidos 90 dias |

### 9.6 Cancelamento

1. Lojista solicita cancelamento.
2. Sistema oferece retenção (desconto, pausa).
3. Se confirmado: efetivo ao fim do ciclo pago.
4. Loja fica offline no dia efetivo.
5. Dados retidos por 90 dias (reativação possível).
6. Após 90 dias: exclusão definitiva (LGPD).

---

## 10. Estrutura dos Painéis e Experiência do Produto

### 10.1 Painel Super Admin

```mermaid
graph TD
    ADMIN["Painel Super Admin"]
    ADMIN --> DASH["Dashboard Global"]
    ADMIN --> TENANTS["Gestão de Tenants"]
    ADMIN --> USERS["Gestão de Usuários"]
    ADMIN --> PLANS["Gestão de Planos"]
    ADMIN --> FINANCE["Financeiro Global"]
    ADMIN --> AUDIT["Auditoria"]
    ADMIN --> SYSTEM["Sistema e Saúde"]
    ADMIN --> SETTINGS["Configurações"]

    DASH --- D1["MRR, ARR, Churn"]
    DASH --- D2["Novos tenants, GMV"]
    DASH --- D3["Alertas operacionais"]

    TENANTS --- T1["Lista/busca/filtro"]
    TENANTS --- T2["Detalhe do tenant"]
    TENANTS --- T3["Suspender/ativar"]

    FINANCE --- F1["Receita por período"]
    FINANCE --- F2["Comissões acumuladas"]
    FINANCE --- F3["Repasses pendentes"]
    FINANCE --- F4["Conciliação"]
```

**Módulos do Super Admin:**

| Módulo | Objetivo |
|--------|----------|
| Dashboard | Visão executiva: MRR, ARR, churn, GMV, novos signups |
| Tenants | CRUD de tenants, suspensão, histórico |
| Usuários | Gestão global de usuários da plataforma |
| Planos | Criar/editar planos e limites |
| Financeiro | Receita, comissões, conciliação, relatórios |
| Auditoria | Logs de ações críticas filtráveis |
| Sistema | Health checks, filas, cache, performance |
| Configurações | Gateways, integrações, e-mail, feature flags |

---

### 10.2 Painel do Lojista (Merchant)

```mermaid
graph TD
    MERCHANT["Painel do Lojista"]
    MERCHANT --> MDASH["Dashboard"]
    MERCHANT --> PRODS["Produtos"]
    MERCHANT --> ORDERS["Pedidos"]
    MERCHANT --> CUSTS["Clientes"]
    MERCHANT --> MARKETING["Marketing"]
    MERCHANT --> FINANCE["Financeiro"]
    MERCHANT --> STORE_CFG["Configurações da Loja"]
    MERCHANT --> APPS["Apps/Integrações"]

    MDASH --- MD1["Vendas hoje/semana/mês"]
    MDASH --- MD2["Pedidos pendentes"]
    MDASH --- MD3["Produtos mais vendidos"]
    MDASH --- MD4["Alertas"]

    PRODS --- P1["Lista de produtos"]
    PRODS --- P2["Importação"]
    PRODS --- P3["Categorias"]
    PRODS --- P4["Estoque"]

    ORDERS --- O1["Lista de pedidos"]
    ORDERS --- O2["Fulfillment"]
    ORDERS --- O3["Devoluções"]

    FINANCE --- MF1["Saldo disponível"]
    FINANCE --- MF2["Extrato/repasses"]
    FINANCE --- MF3["Faturas do plano"]
```

**Módulos do Lojista:**

| Módulo | Páginas Principais |
|--------|-------------------|
| Dashboard | Home com métricas, alertas, ações rápidas |
| Produtos | Lista, criar/editar, variantes, mídia, importação, categorias |
| Pedidos | Lista, detalhe, fulfillment, cancelamento, reembolso |
| Clientes | Lista, detalhe, histórico de compras, tags |
| Marketing | Cupons, descontos (futuro: e-mail marketing) |
| Financeiro | Saldo, extrato, repasses, faturas, comissões |
| Configurações | Dados da loja, domínios, tema, SEO, métodos de envio, pagamento |
| Staff | Convidar, gerenciar permissões |
| Apps | Integrações ativas, marketplace de apps (futuro) |

---

### 10.3 Storefront Público

```mermaid
graph TD
    SF["Storefront"]
    SF --> HOME["Home"]
    SF --> CAT["Categorias"]
    SF --> PDP["Página de Produto"]
    SF --> SEARCH["Busca"]
    SF --> CART["Carrinho"]
    SF --> CK["Checkout"]
    SF --> AUTH["Login/Cadastro"]
    SF --> ACCOUNT["Minha Conta"]
    SF --> PAGES["Páginas Institucionais"]

    HOME --- H1["Banner/Hero"]
    HOME --- H2["Produtos em destaque"]
    HOME --- H3["Categorias"]

    PDP --- PD1["Galeria de imagens"]
    PDP --- PD2["Variantes/Opções"]
    PDP --- PD3["Preço e compra"]
    PDP --- PD4["Descrição"]
    PDP --- PD5["Produtos relacionados"]

    CK --- CK1["Endereço"]
    CK --- CK2["Frete"]
    CK --- CK3["Pagamento"]
    CK --- CK4["Confirmação"]

    ACCOUNT --- AC1["Meus pedidos"]
    ACCOUNT --- AC2["Rastreamento"]
    ACCOUNT --- AC3["Dados pessoais"]
```

**Considerações de UX e Performance:**

| Aspecto | Abordagem |
|---------|-----------|
| SEO | SSR/SSG via Next.js; meta tags dinâmicas; sitemap por tenant |
| Performance | ISR para catálogo; lazy loading de imagens; CDN para assets |
| Mobile | Mobile-first; checkout otimizado para toque |
| Acessibilidade | Semântica HTML; contraste; navegação por teclado |
| Personalização | Temas configuráveis pelo lojista (cores, fontes, layout) |

---

### 10.4 Dependências Frontend → API

| Página/Módulo | APIs Consumidas | Cache |
|---------------|----------------|-------|
| Storefront Home | `GET /storefront/info`, `GET /storefront/products` | ISR 60s |
| PDP | `GET /storefront/products/:slug` | ISR 60s |
| Carrinho | `GET /cart`, `POST /cart/items` | Client-side |
| Checkout | `POST /checkout`, `POST /checkout/pay` | Nenhum |
| Merchant Dashboard | `GET /analytics/summary` | SWR 30s |
| Merchant Produtos | `GET /products` | SWR 15s |
| Merchant Pedidos | `GET /orders` | SWR 10s |
| Admin Dashboard | `GET /admin/dashboard` | SWR 60s |

---

## 11. Escalabilidade e Performance

### 11.1 Evolução em Fases

#### Fase A — Base Enxuta

```mermaid
graph LR
    subgraph "Servidor Ubuntu"
        NGINX["Nginx (Reverse Proxy)"]
        PM2_API["PM2 → API (2 instâncias)"]
        REDIS["Redis"]
        BULL["BullMQ Workers"]
    end

    CDN["CDN (Cloudflare)"]
    MONGO["MongoDB (gerenciado)"]
    S3["S3-compatível"]

    CDN --> NGINX
    NGINX --> PM2_API
    PM2_API --> MONGO
    PM2_API --> REDIS
    PM2_API --> S3
    BULL --> REDIS
    BULL --> MONGO
```

#### Fase B — Escala Intermediária

```mermaid
graph TD
    subgraph "Infraestrutura"
        LB["Load Balancer"]
        subgraph "API Cluster"
            API1["API Node 1"]
            API2["API Node 2"]
            API3["API Node 3"]
        end
        subgraph "Workers"
            W1["Worker Pagamentos"]
            W2["Worker Notificações"]
            W3["Worker Importação"]
        end
        REDIS_C["Redis Cluster"]
        MONGO_RS["MongoDB Replica Set"]
        S3["Object Storage"]
    end

    CDN["CDN"] --> LB
    LB --> API1
    LB --> API2
    LB --> API3
    API1 --> REDIS_C
    API2 --> REDIS_C
    API3 --> REDIS_C
    API1 --> MONGO_RS
    W1 --> REDIS_C
    W2 --> REDIS_C
    W3 --> REDIS_C
    W1 --> MONGO_RS
```

#### Fase C — Escala Avançada

| Componente | Estratégia |
|------------|-----------|
| API | Auto-scaling horizontal (N réplicas) |
| MongoDB | Sharding por `tenantId` para coleções grandes (orders, products) |
| Redis | Cluster com múltiplos shards |
| Filas | Filas segregadas por domínio (pagamentos separado de notificações) |
| Storage | Multi-region S3 com replicação |
| CDN | Edge caching por tenant |
| Observabilidade | APM por tenant, alertas automatizados |

### 11.2 Estratégias de Cache

| Camada | Tecnologia | O Que Cachear | TTL |
|--------|-----------|---------------|-----|
| Edge/CDN | Cloudflare | Assets, imagens, páginas estáticas | 24h+ |
| Application | Redis | Dados de loja, catálogo, sessões | 2-10 min |
| Database | MongoDB indexes | Queries frequentes via índices | - |
| Frontend | Next.js ISR/SWR | Páginas e dados do storefront | 60s |

### 11.3 Filas e Processamento Assíncrono

| Fila | Responsabilidade | Prioridade | Concorrência |
|------|-----------------|-----------|--------------|
| `payments` | Processar webhooks de pagamento | Alta | 5 |
| `orders` | Processar status de pedidos | Alta | 5 |
| `notifications` | Enviar e-mails, SMS, push | Média | 10 |
| `imports` | Importação de produtos | Baixa | 3 |
| `media` | Processamento de imagens (resize, thumbnail) | Baixa | 5 |
| `reports` | Geração de relatórios | Baixa | 2 |
| `reconciliation` | Conciliação financeira diária | Baixa | 1 |

### 11.4 Otimizações de MongoDB

| Estratégia | Aplicação |
|------------|-----------|
| Índices compostos com `tenantId` | Todas as queries multi-tenant |
| Read preference secondary | Relatórios e analytics |
| Aggregation pipeline | Dashboards e métricas |
| Projeção seletiva | Nunca `find({})` sem projeção |
| Connection pooling | Pool de conexões otimizado (min 5, max 50) |
| Replica Set | Leituras distribuídas, alta disponibilidade |
| Sharding | Fase C — `tenantId` como shard key para coleções grandes |

### 11.5 Observabilidade

| Pilar | Ferramenta | Propósito |
|-------|-----------|-----------|
| Logs | Pino (estruturado) + agregador (Loki/ELK) | Debugging, auditoria |
| Métricas | Prometheus + Grafana | Performance, alertas |
| Traces | OpenTelemetry | Rastreamento de requests |
| Uptime | Health check endpoints + UptimeRobot | Disponibilidade |
| Alertas | Grafana Alerts / PagerDuty | Incidentes |

---

## 12. Segurança, Conformidade e Auditoria

### 12.1 OWASP Top 10 — Mitigações

| Vulnerabilidade | Mitigação |
|-----------------|-----------|
| A01 — Broken Access Control | RBAC rigoroso; validação de tenantId em cada request; testes de isolamento |
| A02 — Cryptographic Failures | bcrypt para senhas; TLS 1.3; criptografia de dados sensíveis em repouso |
| A03 — Injection | Mongoose ODM (previne NoSQL injection); validação com Joi/Zod; sanitização de input |
| A04 — Insecure Design | Threat modeling; princípio do menor privilégio; defense in depth |
| A05 — Security Misconfiguration | Headers de segurança (Helmet); desabilitar X-Powered-By; CORS restritivo |
| A06 — Vulnerable Components | Dependabot/Snyk; audit periódico; lockfiles |
| A07 — Auth Failures | Rate limit em login; bloqueio após tentativas; 2FA; tokens com TTL curto |
| A08 — Software/Data Integrity | Verificação de assinatura em webhooks; validação de input; CSP headers |
| A09 — Logging/Monitoring Failures | Logs estruturados; audit trail; alertas de anomalia |
| A10 — SSRF | Validação de URLs externas; blocklist de IPs internos; timeout em requests |

### 12.2 Camadas de Defesa

```mermaid
graph TD
    subgraph "Borda"
        CDN["CDN + WAF (Cloudflare)"]
        DNS["DNS com proteção DDoS"]
    end

    subgraph "Transporte"
        TLS["TLS 1.3 obrigatório"]
        HSTS["HSTS headers"]
    end

    subgraph "Aplicação"
        HELMET["Helmet.js (headers)"]
        CORS["CORS restritivo por origem"]
        RATE["Rate Limiting (por IP e por tenant)"]
        VALID["Validação de input (Zod)"]
        SANIT["Sanitização (XSS, NoSQL)"]
        AUTH["JWT + RBAC"]
        TENANT["Isolamento por tenantId"]
    end

    subgraph "Dados"
        ENCRYPT["Criptografia em repouso (AES-256)"]
        HASH["bcrypt para senhas"]
        MASK["Mascaramento de PII em logs"]
        BACKUP["Backups criptografados"]
    end

    CDN --> TLS
    TLS --> HELMET
    HELMET --> CORS
    CORS --> RATE
    RATE --> VALID
    VALID --> SANIT
    SANIT --> AUTH
    AUTH --> TENANT
    TENANT --> ENCRYPT
```

### 12.3 Rate Limiting

| Endpoint/Grupo | Limite | Janela | Por |
|----------------|--------|--------|-----|
| `/auth/login` | 5 tentativas | 15 min | IP |
| `/auth/register` | 3 cadastros | 1 hora | IP |
| `/auth/forgot-password` | 3 solicitações | 1 hora | IP |
| API geral (autenticado) | 100 requests | 1 min | Usuário |
| API geral (anônimo) | 30 requests | 1 min | IP |
| Webhooks | 1000 requests | 1 min | IP de origem |
| Upload de mídia | 20 uploads | 1 min | Tenant |
| Storefront | 200 requests | 1 min | IP |

### 12.4 CORS

| Ambiente | Origens Permitidas |
|----------|-------------------|
| Desenvolvimento | `localhost:*` |
| Staging | `*.staging.imperiostore.com.br` |
| Produção | `*.imperiostore.com.br` + domínios customizados verificados |

Domínios customizados são resolvidos dinamicamente via middleware que consulta `tenant_domains`.

### 12.5 Gestão de Segredos

| Segredo | Armazenamento | Rotação |
|---------|---------------|---------|
| JWT Secret | Variável de ambiente | A cada deploy major |
| Chaves de gateway | Variável de ambiente | Conforme política do gateway |
| MongoDB connection string | Variável de ambiente | Trimestral |
| Redis password | Variável de ambiente | Trimestral |
| Encryption keys (AES) | Vault ou env separada | Anual |
| API keys de terceiros | Variável de ambiente | Conforme expiração |

**Regras:**
- Nunca commitar segredos em repositório.
- `.env` no `.gitignore`; `.env.example` com placeholders.
- Em produção: variáveis injetadas via Docker secrets ou Vault.

### 12.6 Criptografia

| Tipo | Aplicação | Algoritmo |
|------|-----------|-----------|
| Em trânsito | Toda comunicação | TLS 1.3 |
| Senhas | Hash irreversível | bcrypt (cost 12) |
| PII sensível | CPF, dados bancários | AES-256-GCM (chave em env) |
| Tokens no banco | Refresh tokens, reset tokens | SHA-256 (armazenar hash) |
| Backups | Backup MongoDB | Criptografia antes de upload (GPG ou AES) |

### 12.7 LGPD — Conformidade

| Requisito | Implementação |
|-----------|---------------|
| Consentimento | Termos de uso e política de privacidade obrigatórios no cadastro |
| Acesso a dados | Endpoint para exportação de dados pessoais |
| Retificação | Endpoint para atualização de dados pessoais |
| Exclusão | Soft-delete + exclusão definitiva após período de retenção |
| Portabilidade | Export em formato estruturado (JSON/CSV) |
| Minimização | Coletar apenas dados necessários para a operação |
| Retenção | Política de retenção por tipo de dado documentada |
| DPO | Encarregado de dados designado |
| Incidentes | Procedimento de notificação em 72h |

### 12.8 Dados Sensíveis e Retenção

| Dado | Classificação | Proteção | Retenção |
|------|--------------|----------|----------|
| Senha | Crítico | bcrypt (irreversível) | Até exclusão da conta |
| CPF | Sensível | AES-256 em repouso | Até exclusão + período legal |
| Dados bancários do lojista | Sensível | AES-256 em repouso | Até desvinculação |
| E-mail | Pessoal | Sem criptografia adicional | Até exclusão |
| Endereço | Pessoal | Sem criptografia adicional | Até exclusão |
| Logs com PII | Pessoal | Mascaramento | 90 dias |
| Pedidos | Transacional | Sem criptografia adicional | 5 anos (fiscal) |
| Audit logs | Operacional | Integridade garantida | 1 ano |

### 12.9 Proteção de Webhooks

1. Verificar assinatura HMAC do gateway em cada webhook recebido.
2. Validar IP de origem (quando gateway fornece lista de IPs).
3. Armazenar payload bruto antes de processar.
4. Processar idempotentemente (chave de idempotência).
5. Retornar 200 rapidamente; processar em background.
6. Alertar se taxa de webhooks anormais aumentar.

### 12.10 Fluxo de Auditoria

```mermaid
sequenceDiagram
    participant U as Usuário
    participant API as API
    participant MW as Middleware de Auditoria
    participant DB as MongoDB (audit_logs)
    participant ALERT as Sistema de Alertas

    U->>API: Ação sensível (ex: delete product)
    API->>MW: Intercepta ação
    MW->>DB: Registra audit_log { userId, action, resource, changes, ip, timestamp }

    alt Ação crítica (ex: refund, suspend tenant)
        MW->>ALERT: Dispara alerta para admin
    end

    API->>API: Executa ação
    API-->>U: Resposta
```

---

## 13. Deploy Profissional e Operação

### 13.1 Ambientes

| Ambiente | Propósito | Infraestrutura | Dados |
|----------|-----------|----------------|-------|
| **Development** | Desenvolvimento local | Docker Compose | Dados de seed |
| **Staging** | Testes pré-produção | Servidor dedicado / container | Cópia anonimizada |
| **Production** | Operação real | Infraestrutura escalável | Dados reais |

### 13.2 Docker Compose — Desenvolvimento

Estrutura conceitual do `docker-compose.dev.yml`:

| Serviço | Imagem/Build | Porta | Dependências |
|---------|-------------|-------|-------------|
| api | Build local (./apps/api) | 3001 | mongo, redis |
| web-storefront | Build local (./apps/web-storefront) | 3000 | api |
| web-merchant | Build local (./apps/web-merchant) | 3002 | api |
| web-admin | Build local (./apps/web-admin) | 3003 | api |
| mongo | mongo:7 | 27017 | - |
| redis | redis:7-alpine | 6379 | - |
| mongo-express | mongo-express | 8081 | mongo |
| bull-board | Bull Board UI | 3080 | redis |

### 13.3 Dockerfile de Produção (Conceitual)

**Estratégia multi-stage:**

1. **Stage builder:** imagem Node.js, instala dependências, compila TypeScript.
2. **Stage runner:** imagem Node.js alpine, copia apenas artefatos compilados + node_modules de produção.
3. **Princípios:** non-root user, health check integrado, labels padronizados, `.dockerignore` rigoroso.

### 13.4 PM2 Ecosystem (Conceitual)

| Configuração | Valor |
|-------------|-------|
| Instâncias | `max` (cluster mode) ou número fixo |
| Modo | Cluster |
| Watch | Desabilitado em produção |
| Max memory restart | 512MB |
| Log | Saída para stdout (capturado por Docker/journald) |
| Env | Injetado por variáveis do host/container |
| Health check | HTTP endpoint `/health` |

### 13.5 Deploy Ubuntu (Produção Direta)

**Topologia:**

```mermaid
graph TD
    INTERNET["Internet"]
    CF["Cloudflare CDN/DNS"]
    NGINX["Nginx (SSL + Reverse Proxy)"]
    PM2_API["PM2 → API (cluster)"]
    PM2_WORKER["PM2 → Workers"]
    MONGO["MongoDB (replica set)"]
    REDIS["Redis"]
    S3["MinIO / S3"]

    INTERNET --> CF
    CF --> NGINX
    NGINX -->|/api| PM2_API
    NGINX -->|static| S3
    PM2_API --> MONGO
    PM2_API --> REDIS
    PM2_WORKER --> REDIS
    PM2_WORKER --> MONGO
```

**Passos conceituais:**
1. Provisionar Ubuntu 22.04+ com atualizações de segurança.
2. Instalar Node.js (via nvm), PM2, Nginx, Certbot.
3. Configurar Nginx como reverse proxy com SSL (Let's Encrypt).
4. Configurar PM2 com ecosystem file.
5. Configurar MongoDB (replica set) e Redis.
6. Configurar variáveis de ambiente.
7. Deploy via pull do repositório + build + restart PM2.

### 13.6 Deploy Pterodactyl

**Compatibilidade:**

| Aspecto | Abordagem |
|---------|-----------|
| Egg customizado | JSON egg definindo startup command, variáveis, Docker image |
| Startup | `pm2-runtime ecosystem.config.js` |
| Variáveis | Configuradas via painel Pterodactyl (env vars) |
| Portas | Allocation no painel; bind na porta interna |
| Storage | Volume montado para dados persistentes |
| Logs | Capturados via stdout do container |
| Update | Upload de build ou pull via git no file manager |

**Egg Config:**

| Campo | Valor |
|-------|-------|
| Docker Image | `node:20-alpine` ou custom |
| Startup Command | `pm2-runtime start ecosystem.config.js` |
| Config Files | `ecosystem.config.js` |
| Allocated Ports | 1 (API) |
| Environment Variables | PORT, MONGODB_URI, REDIS_URL, JWT_SECRET, etc. |

### 13.7 CI/CD

```mermaid
graph LR
    subgraph "CI (a cada push/PR)"
        LINT["Lint + Format"]
        TYPE["Type Check"]
        TEST["Testes unitários"]
        BUILD["Build"]
        AUDIT["Security audit"]
    end

    subgraph "CD (merge em main)"
        IMG["Build Docker image"]
        PUSH["Push para registry"]
        DEPLOY_STG["Deploy Staging"]
        SMOKE["Smoke tests"]
        APPROVE["Aprovação manual"]
        DEPLOY_PROD["Deploy Produção"]
        HEALTH["Health check"]
    end

    LINT --> TYPE --> TEST --> BUILD --> AUDIT
    AUDIT --> IMG --> PUSH --> DEPLOY_STG --> SMOKE --> APPROVE --> DEPLOY_PROD --> HEALTH
```

**Pipeline:**

| Etapa | Gatilho | Ação | Falha = |
|-------|---------|------|---------|
| Lint | Push/PR | ESLint + Prettier | Bloqueia merge |
| Type check | Push/PR | `tsc --noEmit` | Bloqueia merge |
| Tests | Push/PR | Jest (unitários) | Bloqueia merge |
| Build | Push/PR | Build de todos os apps | Bloqueia merge |
| Security | Push/PR | `npm audit` + Snyk | Warning/bloqueia |
| Deploy Staging | Merge em `main` | Build + deploy automático | Alerta |
| Smoke Tests | Pós-deploy staging | Testes de sanidade | Rollback staging |
| Deploy Produção | Aprovação manual | Build + deploy | Rollback automático |
| Health Check | Pós-deploy prod | Verifica endpoints | Rollback automático |

### 13.8 Variáveis de Ambiente

| Variável | Escopo | Sensível | Descrição |
|----------|--------|----------|-----------|
| `NODE_ENV` | Todos | Não | `development`, `staging`, `production` |
| `PORT` | API | Não | Porta do servidor |
| `MONGODB_URI` | API/Workers | Sim | Connection string |
| `REDIS_URL` | API/Workers | Sim | URL do Redis |
| `JWT_SECRET` | API | Sim | Segredo para assinar tokens |
| `JWT_REFRESH_SECRET` | API | Sim | Segredo para refresh tokens |
| `BCRYPT_ROUNDS` | API | Não | Cost factor do bcrypt |
| `ENCRYPTION_KEY` | API | Sim | Chave AES para dados sensíveis |
| `MERCADOPAGO_ACCESS_TOKEN` | API | Sim | Token do Mercado Pago |
| `PAGARME_API_KEY` | API | Sim | Chave do Pagar.me |
| `ASAAS_API_KEY` | API | Sim | Chave do Asaas |
| `STRIPE_SECRET_KEY` | API | Sim | Chave do Stripe |
| `STRIPE_WEBHOOK_SECRET` | API | Sim | Segredo para webhooks Stripe |
| `S3_BUCKET` | API | Não | Bucket para mídia |
| `S3_ACCESS_KEY` | API | Sim | Credencial S3 |
| `S3_SECRET_KEY` | API | Sim | Credencial S3 |
| `S3_ENDPOINT` | API | Não | Endpoint S3 (MinIO/AWS) |
| `MAIL_HOST` | API | Não | SMTP host |
| `MAIL_USER` | API | Sim | SMTP user |
| `MAIL_PASS` | API | Sim | SMTP password |
| `PLATFORM_URL` | Todos | Não | URL base da plataforma |
| `CDN_URL` | Todos | Não | URL da CDN |
| `CORS_ORIGINS` | API | Não | Origens permitidas |

### 13.9 Backup e Restore MongoDB

| Rotina | Frequência | Retenção | Método |
|--------|-----------|----------|--------|
| Backup completo | Diário (madrugada) | 30 dias | `mongodump` comprimido + upload S3 |
| Backup incremental | A cada 6 horas | 7 dias | Oplog-based (replica set) |
| Backup pré-deploy | Antes de cada deploy | 7 dias | `mongodump` do banco principal |
| Teste de restore | Semanal | - | Restore em ambiente isolado |

### 13.10 Health Checks

| Endpoint | Verificação | Resposta OK |
|----------|------------|-------------|
| `GET /health` | API respondendo | `200 { status: "ok" }` |
| `GET /health/db` | Conexão MongoDB | `200 { mongo: "connected" }` |
| `GET /health/redis` | Conexão Redis | `200 { redis: "connected" }` |
| `GET /health/ready` | Todos os serviços | `200 { ready: true }` |

### 13.11 Rotinas Operacionais

| Rotina | Objetivo | Frequência |
|--------|----------|-----------|
| Backup MongoDB | Proteção contra perda de dados | Diário |
| Teste de restore | Validar integridade dos backups | Semanal |
| Rotação de logs | Evitar consumo de disco | Diário |
| Auditoria de segurança | Identificar vulnerabilidades | Mensal |
| Atualização de dependências | Corrigir vulnerabilidades | Quinzenal |
| Limpeza de dados expirados | TTL manual + verificação | Semanal |
| Conciliação financeira | Verificar divergências | Diário |
| Monitoramento de performance | Identificar gargalos | Contínuo |
| Revisão de alertas | Ajustar thresholds | Semanal |

### 13.12 Rollback

| Cenário | Estratégia |
|---------|-----------|
| Deploy com bug | Rollback para imagem Docker anterior / PM2 reload versão anterior |
| Corrupção de dados | Restore do backup mais recente em ambiente isolado; avaliação de impacto |
| Downtime de gateway | Circuit breaker ativado; fallback para gateway alternativo |
| Falha de infraestrutura | Health check detecta; reinicio automático via PM2/Docker restart policy |

---

## Apêndice A — Justificativas de Decisões Críticas

### Por que MongoDB?

| Fator | Justificativa |
|-------|---------------|
| Flexibilidade de schema | Catálogo de dropshipping possui atributos variáveis por produto/nicho |
| Escalabilidade horizontal | Sharding nativo para crescimento |
| Ecossistema Node.js | Mongoose é maduro e produtivo |
| Performance de leitura | Otimizado para padrões de e-commerce (muitas leituras) |

**Mitigação de riscos:**
- Consistência em pagamentos: usar `transactions` (replica set) para operações financeiras.
- Relações complexas: modelar com referências + populate seletivo; evitar over-embedding.
- Relatórios: read replicas + aggregation pipelines otimizados.

### Por que Monorepo?

- Equipe inicial pequena/média com forte acoplamento entre front e back.
- TypeScript end-to-end com compartilhamento de tipos garante segurança de contrato.
- Build cache via Turborepo acelera CI/CD significativamente.
- Critério de saída: migrar módulo para repo separado quando tiver time dedicado (3+ devs) + deploy independente justificável.

### Por que Shared DB + tenantId?

- MongoDB não possui RLS nativo — qualquer isolamento é na aplicação.
- Database-per-tenant com muitos tenants (milhares de lojas) gera overhead operacional inaceitável.
- Analytics globais, billing centralizado e antifraude exigem visão transversal dos dados.
- Salvaguarda: camada de acesso a dados obrigatória com injeção automática de `tenantId`.

### Por que Deploy em Fases?

- Over-engineering inicial desperdiça recursos e aumenta complexidade sem demanda real.
- Começar com PM2 + Docker em servidor único permite validar produto e modelo de negócio.
- Escalar horizontalmente é trivial quando a aplicação é stateless (JWT + Redis para sessão).
- Critérios de evolução: latência p95 acima de 500ms, disponibilidade abaixo de 99.5%, ou volume de requests acima da capacidade do servidor.

### Por que Brasil-first em Pagamentos?

- 90%+ do GMV inicial será em BRL, via PIX e cartão nacional.
- Mercado Pago, Pagar.me e Asaas possuem melhor cobertura de métodos brasileiros.
- Stripe adicionado como camada de expansão internacional.
- Adapter pattern permite adicionar/remover gateways sem impacto no domínio.

---

## Apêndice B — Glossário

| Termo | Definição |
|-------|-----------|
| **Tenant** | Entidade lógica representando um lojista e sua loja na plataforma |
| **tenantId** | Identificador único do tenant, presente em todas as entidades multi-tenant |
| **GMV** | Gross Merchandise Volume — volume bruto de vendas |
| **MRR** | Monthly Recurring Revenue — receita mensal recorrente |
| **ARR** | Annual Recurring Revenue — receita anual recorrente |
| **Dunning** | Processo de recuperação de pagamentos inadimplentes |
| **Split** | Divisão automática do pagamento entre plataforma e lojista |
| **Payout** | Repasse de valores devidos ao lojista |
| **Storefront** | Vitrine pública da loja acessível pelo cliente final |
| **SKU** | Stock Keeping Unit — identificador único de variante |
| **Fulfillment** | Processo de despacho e entrega de um pedido |
| **ISR** | Incremental Static Regeneration — recurso Next.js |
| **BFF** | Backend for Frontend — camada de agregação para o frontend |
| **RBAC** | Role-Based Access Control — controle de acesso por papéis |
| **PII** | Personally Identifiable Information — dados pessoais identificáveis |

---

*Fim do documento de arquitetura — Imperio Store v1.0*
