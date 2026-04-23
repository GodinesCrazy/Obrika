# Technical Architecture

## Arquitectura recomendada
Monorepo con apps desacopladas y packages compartidos.

## Stack
- Package manager: pnpm
- Monorepo: Turborepo
- Frontend web: Next.js
- Mobile: Expo React Native
- Backend API: NestJS
- ORM: Prisma
- DB: PostgreSQL
- Cache/queues: Redis + BullMQ
- Storage: S3-compatible
- Auth: JWT + refresh + OTP/email
- Payments: adapter layer
- Infra: Vercel + Railway

## Apps
- apps/web
- apps/mobile
- apps/api
- apps/worker
- apps/admin (o integrado en web con route group protegido)

## Packages
- packages/ui
- packages/config
- packages/types
- packages/utils
- packages/eslint-config
- packages/tsconfig
- packages/domain
- packages/testing

## Módulos backend
- auth
- users
- providers
- customers
- categories
- jobs/orders
- quotes
- pricing
- payments
- ledger
- payouts
- disputes
- verification
- files
- notifications
- geo
- admin
- analytics
- audit

## Eventos clave
- user.created
- provider.submitted
- provider.approved
- order.requested
- order.accepted
- payment.authorized
- work.started
- work.completed
- customer.approved
- payout.released
- dispute.opened
- refund.processed

## Principios de diseño
- domain-first
- integración por adapters
- side effects en jobs
- idempotencia
- auditabilidad
